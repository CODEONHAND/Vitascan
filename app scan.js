class CameraApp {
    constructor() {
        this.currentStream = null;
        this.currentFacingMode = 'user'; // 'user' for front, 'environment' for back
        this.capturedImageData = null;
        this.hasMultipleCameras = false;
        this.initializationTimeout = null;
        this.isInitializing = false;
        
        // DOM elements
        this.loadingState = document.getElementById('loadingState');
        this.errorState = document.getElementById('errorState');
        this.cameraContainer = document.getElementById('cameraContainer');
        this.photoPreviewContainer = document.getElementById('photoPreviewContainer');
        this.cameraPreview = document.getElementById('cameraPreview');
        this.captureCanvas = document.getElementById('captureCanvas');
        this.photoPreview = document.getElementById('photoPreview');
        this.captureControls = document.getElementById('captureControls');
        this.photoControls = document.getElementById('photoControls');
        this.errorMessage = document.getElementById('errorMessage');
        this.toastContainer = document.getElementById('toastContainer');
        
        // Buttons
        this.cameraSwitchBtn = document.getElementById('cameraSwitchBtn');
        this.captureBtn = document.getElementById('captureBtn');
        this.retakeBtn = document.getElementById('retakeBtn');
        this.saveBtn = document.getElementById('saveBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.retryBtn = document.getElementById('retryBtn');
        
        this.init();
    }
    
    async init() {
        console.log('Initializing camera app...');
        this.bindEvents();
        
        // Small delay to ensure DOM is fully ready
        setTimeout(async () => {
            await this.checkCameraSupport();
            await this.initializeCamera();
        }, 100);
    }
    
    bindEvents() {
        console.log('Binding events...');
        
        // Capture and camera controls
        this.captureBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            this.capturePhoto();
        });
        
        this.retakeBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            this.retakePhoto();
        });
        
        this.saveBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            this.savePhoto();
        });
        
        this.downloadBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            this.downloadPhoto();
        });
        
        // Retry button - this is critical for the error case
        this.retryBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Retry button clicked');
            this.retryInitialization();
        });
        
        this.cameraSwitchBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            this.switchCamera();
        });
        
        // Handle visibility change
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && this.currentStream) {
                this.stopCamera();
            } else if (!document.hidden && !this.currentStream && !this.isInitializing) {
                setTimeout(() => this.initializeCamera(), 1000);
            }
        });
    }
    
    async retryInitialization() {
        console.log('Retrying camera initialization...');
        this.isInitializing = false; // Reset flag
        await this.initializeCamera();
    }
    
    async checkCameraSupport() {
        console.log('Checking camera support...');
        
        if (!navigator.mediaDevices) {
            this.showError('Browser Not Supported', 'Your browser does not support camera access. Please use a modern browser like Chrome, Firefox, or Safari.');
            return false;
        }
        
        if (!navigator.mediaDevices.getUserMedia) {
            this.showError('Camera API Not Supported', 'Your browser does not support the camera API. Please update your browser or use a different one.');
            return false;
        }
        
        // Check for multiple cameras
        try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            const videoDevices = devices.filter(device => device.kind === 'videoinput');
            this.hasMultipleCameras = videoDevices.length > 1;
            console.log(`Found ${videoDevices.length} video devices`);
            
            // Show/hide camera switch button
            if (this.cameraSwitchBtn) {
                this.cameraSwitchBtn.style.display = this.hasMultipleCameras ? 'flex' : 'none';
            }
        } catch (error) {
            console.warn('Could not enumerate devices:', error);
        }
        
        return true;
    }
    
    async initializeCamera() {
        if (this.isInitializing) {
            console.log('Camera initialization already in progress...');
            return;
        }
        
        console.log('Starting camera initialization...');
        this.isInitializing = true;
        
        try {
            this.showLoadingState();
            
            // Clear any existing timeout
            if (this.initializationTimeout) {
                clearTimeout(this.initializationTimeout);
                this.initializationTimeout = null;
            }
            
            // Stop any existing stream
            this.stopCamera();
            
            // Start with basic constraints
            let constraints = {
                video: {
                    facingMode: this.currentFacingMode,
                    width: { ideal: 640, max: 1280 },
                    height: { ideal: 480, max: 720 }
                },
                audio: false
            };
            
            console.log('Requesting camera access with constraints:', constraints);
            
            // Set a reasonable timeout
            const timeoutPromise = new Promise((_, reject) => {
                this.initializationTimeout = setTimeout(() => {
                    reject(new Error('Camera initialization timeout - please check your camera permissions'));
                }, 8000); // 8 second timeout
            });
            
            const cameraPromise = navigator.mediaDevices.getUserMedia(constraints);
            
            this.currentStream = await Promise.race([cameraPromise, timeoutPromise]);
            
            // Clear timeout on success
            if (this.initializationTimeout) {
                clearTimeout(this.initializationTimeout);
                this.initializationTimeout = null;
            }
            
            console.log('Camera stream obtained:', this.currentStream);
            
            // Set video source
            this.cameraPreview.srcObject = this.currentStream;
            
            // Wait for video to be ready
            await this.waitForVideoReady();
            
            this.showCameraState();
            this.showToast('Camera ready!', 'success');
            console.log('Camera initialization successful');
            
        } catch (error) {
            console.error('Error initializing camera:', error);
            
            // Clear timeout on error
            if (this.initializationTimeout) {
                clearTimeout(this.initializationTimeout);
                this.initializationTimeout = null;
            }
            
            this.handleCameraError(error);
        } finally {
            this.isInitializing = false;
        }
    }
    
    waitForVideoReady() {
        return new Promise((resolve, reject) => {
            const video = this.cameraPreview;
            
            // Set up timeout
            const timeout = setTimeout(() => {
                cleanup();
                reject(new Error('Video ready timeout'));
            }, 5000);
            
            const cleanup = () => {
                clearTimeout(timeout);
                video.onloadedmetadata = null;
                video.oncanplay = null;
                video.onloadeddata = null;
                video.onplaying = null;
            };
            
            const handleReady = () => {
                console.log('Video ready, readyState:', video.readyState);
                cleanup();
                resolve();
            };
            
            // Try multiple approaches
            if (video.readyState >= 2) { // HAVE_CURRENT_DATA
                handleReady();
                return;
            }
            
            // Set up multiple event listeners
            video.onloadedmetadata = handleReady;
            video.oncanplay = handleReady;
            video.onloadeddata = handleReady;
            video.onplaying = handleReady;
            
            // Try to play the video
            const playPromise = video.play();
            if (playPromise) {
                playPromise.catch(error => {
                    console.warn('Video play failed:', error);
                    // Don't reject here, other events might still fire
                });
            }
            
            // Fallback check after a short delay
            setTimeout(() => {
                if (video.readyState >= 1) { // HAVE_METADATA
                    handleReady();
                }
            }, 1000);
        });
    }
    
    handleCameraError(error) {
        console.error('Camera error details:', error);
        
        let title = 'Camera Error';
        let message = 'Could not access camera.';
        
        if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
            title = 'Camera Permission Required';
            message = 'Please allow camera access in your browser. Look for a camera icon in the address bar and click "Allow", then click "Try Again" below.';
        } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
            title = 'No Camera Found';
            message = 'No camera was detected on your device. Please connect a camera and try again.';
        } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
            title = 'Camera In Use';
            message = 'Your camera is being used by another application. Please close other apps that might be using the camera and try again.';
        } else if (error.name === 'OverconstrainedError' || error.name === 'ConstraintNotSatisfiedError') {
            title = 'Camera Incompatible';
            message = 'Your camera settings are incompatible. Try switching cameras if available.';
        } else if (error.name === 'NotSupportedError') {
            title = 'Camera Not Supported';
            message = 'Camera access is not supported in this browser. Please use Chrome, Firefox, or Safari.';
        } else if (error.message && error.message.includes('timeout')) {
            title = 'Camera Timeout';
            message = 'Camera took too long to start. This might be due to permission issues or the camera being in use. Please ensure you allow camera access and try again.';
        } else if (error.message) {
            message = error.message;
        }
        
        this.showError(title, message);
    }
    
    async switchCamera() {
        if (!this.hasMultipleCameras || this.isInitializing) return;
        
        try {
            // Add loading state to switch button
            this.cameraSwitchBtn.style.opacity = '0.5';
            this.cameraSwitchBtn.style.pointerEvents = 'none';
            
            // Switch facing mode
            this.currentFacingMode = this.currentFacingMode === 'user' ? 'environment' : 'user';
            
            await this.initializeCamera();
            
            this.showToast(`Switched to ${this.currentFacingMode === 'user' ? 'front' : 'back'} camera`, 'info');
            
        } catch (error) {
            console.error('Error switching camera:', error);
            // Revert facing mode on error
            this.currentFacingMode = this.currentFacingMode === 'user' ? 'environment' : 'user';
            this.showToast('Could not switch camera', 'error');
        } finally {
            // Restore switch button
            this.cameraSwitchBtn.style.opacity = '1';
            this.cameraSwitchBtn.style.pointerEvents = 'auto';
        }
    }
    
    capturePhoto() {
        try {
            console.log('Capturing photo...');
            
            const video = this.cameraPreview;
            
            // Ensure video is ready
            if (!video || video.readyState < 2) {
                this.showToast('Camera not ready, please wait...', 'warning');
                return;
            }
            
            // Create flash effect
            this.createFlashEffect();
            
            // Setup canvas
            const canvas = this.captureCanvas;
            const context = canvas.getContext('2d');
            
            // Set canvas size to match video
            const videoWidth = video.videoWidth || video.clientWidth || 640;
            const videoHeight = video.videoHeight || video.clientHeight || 480;
            
            canvas.width = videoWidth;
            canvas.height = videoHeight;
            
            console.log(`Capturing at ${canvas.width}x${canvas.height}`);
            
            // Clear canvas
            context.clearRect(0, 0, canvas.width, canvas.height);
            
            // Save current transform
            context.save();
            
            // Flip horizontally for front camera (mirror effect)
            if (this.currentFacingMode === 'user') {
                context.scale(-1, 1);
                context.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
            } else {
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
            }
            
            // Restore transform
            context.restore();
            
            // Convert to blob with high quality
            canvas.toBlob((blob) => {
                if (!blob) {
                    this.showToast('Failed to capture photo', 'error');
                    return;
                }
                
                this.capturedImageData = {
                    blob: blob,
                    dataUrl: canvas.toDataURL('image/jpeg', 0.95),
                    timestamp: new Date().toISOString(),
                    width: canvas.width,
                    height: canvas.height
                };
                
                console.log('Photo captured successfully:', this.capturedImageData.width + 'x' + this.capturedImageData.height);
                this.showPhotoPreview();
                this.showToast('Photo captured!', 'success');
            }, 'image/jpeg', 0.95);
            
        } catch (error) {
            console.error('Error capturing photo:', error);
            this.showToast('Failed to capture photo', 'error');
        }
    }
    
    createFlashEffect() {
        const flash = document.createElement('div');
        flash.className = 'camera-flash';
        flash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: white;
            z-index: 9999;
            pointer-events: none;
            animation: cameraFlash 0.2s ease-out;
        `;
        
        document.body.appendChild(flash);
        
        setTimeout(() => {
            if (document.body.contains(flash)) {
                document.body.removeChild(flash);
            }
        }, 200);
    }
    
    showPhotoPreview() {
        if (!this.capturedImageData) return;
        
        this.photoPreview.src = this.capturedImageData.dataUrl;
        this.stopCamera();
        
        // Transition to photo state
        this.cameraContainer.classList.add('hidden');
        this.captureControls.classList.add('hidden');
        this.photoPreviewContainer.classList.remove('hidden');
        this.photoControls.classList.remove('hidden');
    }
    
    retakePhoto() {
        console.log('Retaking photo...');
        this.capturedImageData = null;
        
        // Transition back to camera state
        this.photoPreviewContainer.classList.add('hidden');
        this.photoControls.classList.add('hidden');
        
        // Restart camera
        this.initializeCamera();
    }
    
    savePhoto() {
        if (!this.capturedImageData) return;
        
        console.log('Saving photo...');
        this.showToast('Photo saved successfully!', 'success');
        
        // Log photo information for integration purposes
        console.log('Photo available for saving:', {
            size: this.capturedImageData.blob.size,
            type: this.capturedImageData.blob.type,
            dimensions: `${this.capturedImageData.width}x${this.capturedImageData.height}`,
            timestamp: this.capturedImageData.timestamp
        });
    }
    
    downloadPhoto() {
        if (!this.capturedImageData) return;
        
        try {
            console.log('Downloading photo...');
            const link = document.createElement('a');
            link.href = this.capturedImageData.dataUrl;
            link.download = `photo-${new Date().getTime()}.jpg`;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            
            // Clean up
            setTimeout(() => {
                if (document.body.contains(link)) {
                    document.body.removeChild(link);
                }
            }, 100);
            
            this.showToast('Photo downloaded!', 'success');
            
        } catch (error) {
            console.error('Error downloading photo:', error);
            this.showToast('Failed to download photo', 'error');
        }
    }
    
    stopCamera() {
        if (this.currentStream) {
            console.log('Stopping camera...');
            this.currentStream.getTracks().forEach(track => {
                track.stop();
            });
            this.currentStream = null;
            this.cameraPreview.srcObject = null;
        }
    }
    
    showLoadingState() {
        console.log('Showing loading state');
        this.hideAllStates();
        this.loadingState.classList.remove('hidden');
    }
    
    showCameraState() {
        console.log('Showing camera state');
        this.hideAllStates();
        this.cameraContainer.classList.remove('hidden');
        this.captureControls.classList.remove('hidden');
    }
    
    showError(title, message) {
        console.log('Showing error state:', title, message);
        this.hideAllStates();
        this.errorMessage.textContent = message;
        const titleElement = this.errorState.querySelector('h3');
        if (titleElement) {
            titleElement.textContent = title;
        }
        this.errorState.classList.remove('hidden');
    }
    
    hideAllStates() {
        this.loadingState?.classList.add('hidden');
        this.errorState?.classList.add('hidden');
        this.cameraContainer?.classList.add('hidden');
        this.photoPreviewContainer?.classList.add('hidden');
        this.captureControls?.classList.add('hidden');
        this.photoControls?.classList.add('hidden');
    }
    
    showToast(message, type = 'info', duration = 3000) {
        if (!this.toastContainer) return;
        
        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        
        const icon = this.getToastIcon(type);
        
        toast.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px;">
                ${icon}
                <span>${message}</span>
            </div>
            <button class="toast-close" aria-label="Close">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        `;
        
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn?.addEventListener('click', () => {
            this.removeToast(toast);
        });
        
        this.toastContainer.appendChild(toast);
        
        // Auto remove after duration
        setTimeout(() => {
            if (toast.parentNode) {
                this.removeToast(toast);
            }
        }, duration);
    }
    
    removeToast(toast) {
        if (!toast || !toast.parentNode) return;
        
        toast.classList.add('toast-exit');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }
    
    getToastIcon(type) {
        const icons = {
            success: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>',
            error: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
            info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
            warning: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
        };
        return icons[type] || icons.info;
    }
    
    // Cleanup method
    destroy() {
        console.log('Destroying camera app...');
        this.stopCamera();
        if (this.initializationTimeout) {
            clearTimeout(this.initializationTimeout);
        }
        this.isInitializing = false;
    }
}

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

function initApp() {
    console.log('DOM ready, initializing camera app...');
    try {
        window.cameraApp = new CameraApp();
    } catch (error) {
        console.error('Failed to initialize camera app:', error);
    }
}

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (window.cameraApp) {
        window.cameraApp.destroy();
    }
});

// Export for module usage (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CameraApp;
}