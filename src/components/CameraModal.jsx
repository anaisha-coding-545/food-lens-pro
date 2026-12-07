import React, { useRef, useState, useEffect } from 'react';
import { Camera, X, RefreshCw, AlertCircle, Upload, Check } from 'lucide-react';

export default function CameraModal({ isOpen, onClose, onCapturePhoto }) {
  const videoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [cameraError, setCameraError] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [facingMode, setFacingMode] = useState('environment'); // 'environment' (back) or 'user' (front)
  const fileInputFallbackRef = useRef(null);

  // Initialize camera stream when modal opens
  useEffect(() => {
    if (!isOpen) {
      stopCameraStream();
      return;
    }

    startCamera();

    return () => {
      stopCameraStream();
    };
  }, [isOpen, facingMode]);

  const startCamera = async () => {
    setIsInitializing(true);
    setCameraError(null);
    stopCameraStream();

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access is not supported by your browser.');
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setIsInitializing(false);
    } catch (err) {
      console.warn('Camera initialization error:', err);
      setCameraError(
        err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError'
          ? 'Camera permission was denied. Please allow camera access in your browser settings or upload an image file instead.'
          : 'Unable to start camera. You can still upload a picture from your device.'
      );
      setIsInitializing(false);
    }
  };

  const stopCameraStream = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const captureFrame = () => {
    if (!videoRef.current) return;

    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    stopCameraStream();
    onCapturePhoto(dataUrl, 'Camera Photo Scan');
    onClose();
  };

  const toggleFacingMode = () => {
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  const handleFallbackFileInput = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        stopCameraStream();
        onCapturePhoto(event.target.result, file.name);
        onClose();
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-lg max-h-[92dvh] overflow-y-auto bg-stone-900 rounded-3xl shadow-2xl border border-stone-800 text-white">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between p-4 px-5 border-b border-stone-800 bg-stone-900/90">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brand-600/20 text-brand-400 flex items-center justify-center">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-stone-100">Capture Food Product</h3>
              <p className="text-[11px] text-stone-400">Position the food package or label in frame</p>
            </div>
          </div>

          <button
            onClick={() => {
              stopCameraStream();
              onClose();
            }}
            className="p-1.5 rounded-xl hover:bg-stone-800 text-stone-400 hover:text-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Viewfinder viewport */}
        <div className="relative aspect-[4/3] bg-black flex items-center justify-center overflow-hidden">
          
          {isInitializing && (
            <div className="flex flex-col items-center gap-3 text-stone-400">
              <RefreshCw className="w-8 h-8 animate-spin text-brand-500" />
              <p className="text-xs font-medium">Starting camera...</p>
            </div>
          )}

          {cameraError ? (
            <div className="p-6 text-center max-w-xs space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-400 mx-auto flex items-center justify-center">
                <AlertCircle className="w-6 h-6" />
              </div>
              <p className="text-xs text-stone-300 leading-relaxed">{cameraError}</p>
              
              <button
                onClick={() => fileInputFallbackRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-md transition-colors"
              >
                <Upload className="w-4 h-4" />
                Upload Image Instead
              </button>
              
              <input
                ref={fileInputFallbackRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={handleFallbackFileInput}
              />
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />

              {/* Viewfinder crosshairs and scanner frame */}
              <div className="absolute inset-8 pointer-events-none border-2 border-dashed border-brand-400/60 rounded-2xl flex items-center justify-center">
                <div className="absolute top-2 left-2 text-[10px] font-mono uppercase bg-black/60 px-2 py-0.5 rounded text-brand-300">
                  Align Barcode / Nutrition Label
                </div>
                {/* Laser scan line effect */}
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-brand-400 to-transparent laser-scanner" />
              </div>
            </>
          )}

        </div>

        {/* Action Controls */}
        <div className="p-4 px-6 bg-stone-900 border-t border-stone-800 flex items-center justify-between">
          
          <button
            onClick={toggleFacingMode}
            disabled={!stream}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-stone-300 hover:text-white hover:bg-stone-800 disabled:opacity-30 transition-colors"
            title="Switch Camera"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">Flip Camera</span>
          </button>

          {/* Shutter button */}
          <button
            onClick={captureFrame}
            disabled={!stream || isInitializing}
            className="w-16 h-16 rounded-full bg-white p-1.5 shadow-xl hover:scale-105 active:scale-95 disabled:opacity-40 transition-transform duration-150 flex items-center justify-center"
            title="Capture Photo"
          >
            <div className="w-full h-full rounded-full border-2 border-stone-900 bg-brand-600 flex items-center justify-center">
              <Camera className="w-6 h-6 text-white" />
            </div>
          </button>

          <button
            onClick={() => {
              stopCameraStream();
              onClose();
            }}
            className="px-3 py-2 rounded-xl text-xs font-medium text-stone-400 hover:text-stone-200 transition-colors"
          >
            Cancel
          </button>

        </div>

      </div>

    </div>
  );
}
