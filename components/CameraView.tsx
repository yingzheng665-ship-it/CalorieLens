
import React, { useRef, useEffect, useState } from 'react';
import { analyzeFoodImage, AnalysisResult } from '../services/geminiService';

interface Props {
  onAnalysis: (result: AnalysisResult, image: string) => void;
  onCancel: () => void;
}

const CameraView: React.FC<Props> = ({ onAnalysis, onCancel }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera access error:", err);
        setError("Unable to access camera. Please check permissions.");
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current || analyzing) return;

    setAnalyzing(true);
    const context = canvasRef.current.getContext('2d');
    if (!context) return;

    // Draw frame to canvas
    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    context.drawImage(videoRef.current, 0, 0);

    // Convert to base64
    const imageData = canvasRef.current.toDataURL('image/jpeg', 0.8);
    const base64Image = imageData.split(',')[1];

    try {
      const result = await analyzeFoodImage(base64Image);
      onAnalysis(result, imageData);
    } catch (err) {
      console.error("Analysis failed:", err);
      setError("AI analysis failed. Please try again.");
      setAnalyzing(false);
    }
  };

  return (
    <div className="relative h-full w-full bg-black flex flex-col justify-between overflow-hidden animate-in fade-in duration-500">
      <video 
        ref={videoRef} 
        autoPlay 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />
      
      <canvas ref={canvasRef} className="hidden" />

      {/* Top App Bar */}
      <div className="flex items-center justify-between p-6 pt-12 z-10">
        <button 
          onClick={onCancel}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="flex gap-4">
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white">
            <span className="material-symbols-outlined">flash_on</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </div>

      {/* Center Viewfinder */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-10">
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl relative border-2 border-primary/40 shadow-[0_0_20px_rgba(32,223,96,0.2)]">
          {/* Corner accents */}
          <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
          <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
          <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
          
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <div className="bg-primary/90 text-white px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg">
              <span className="material-symbols-outlined text-sm">target</span>
              AI Recognition Active
            </div>
          </div>
        </div>
        <p className="mt-20 text-white/90 font-medium text-sm drop-shadow-md">Align food within the frame</p>
      </div>

      {/* Bottom Controls */}
      <div className="p-8 pb-12 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md rounded-t-[2.5rem] border-t border-white/20 relative z-10">
        <div className="flex items-center justify-between max-w-sm mx-auto">
          <button className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 rounded-xl border-2 border-white overflow-hidden shadow-sm group-hover:scale-105 transition-transform bg-white/50">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdRSfV0P535YiNodzDUV1QHZhc-ZB9T2wagGy4Iowl0uAIV5Zc3FvrwMgO8jSz8Zsrm50bLZ0kyg3kFpZPsCmPVO8A1r-mXj-zU3M1F4UPxA_FKoy_GjJKP8Dso2f587N7zIE-zR6PwZiKUuU9hCkdcs3OTp8q0bpY-yN05yS9NTi8dc_D-TINYnehwG7dnB5bd3-SuhQytzPIGMMZbBMz0Q1kdFGj6zLTRyCYZykFMpcVucMgdMIVZ_h0l7v4ZAkyAxQiJ3OVGwlW" 
                className="w-full h-full object-cover" 
                alt="Recent" 
              />
            </div>
            <span className="text-[10px] font-bold text-sage uppercase tracking-wider">Gallery</span>
          </button>

          <button 
            onClick={captureAndAnalyze}
            disabled={analyzing}
            className="relative flex items-center justify-center group"
          >
            <div className={`absolute w-20 h-20 rounded-full border-2 border-primary/40 group-active:scale-110 transition-transform ${analyzing ? 'animate-ping' : ''}`}></div>
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg group-active:scale-95 transition-transform border-4 border-white">
              <span className="material-symbols-outlined text-white text-3xl">restaurant</span>
            </div>
          </button>

          <button className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-sage group-hover:text-primary transition-colors">
              <span className="material-symbols-outlined">history</span>
            </div>
            <span className="text-[10px] font-bold text-sage uppercase tracking-wider">Log</span>
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-8">
          <span className="text-sage font-bold text-xs uppercase tracking-widest opacity-50">Meal</span>
          <span className="text-primary font-bold text-xs uppercase tracking-widest relative">
            Recognition
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full"></span>
          </span>
          <span className="text-sage font-bold text-xs uppercase tracking-widest opacity-50">Barcode</span>
        </div>
      </div>

      {/* Analyzing Overlay */}
      {analyzing && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-primary/20 shadow-xl flex items-center gap-4 animate-pulse">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
              <span className="material-symbols-outlined animate-spin">auto_awesome</span>
            </div>
            <div>
              <h4 className="text-sage text-xs font-bold uppercase tracking-tighter">Analyzing...</h4>
              <p className="text-[#112116] text-sm font-semibold">Detecting nutritional value</p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="fixed top-24 left-6 right-6 z-50 bg-red-500/90 text-white p-4 rounded-xl text-center shadow-xl animate-in slide-in-from-top duration-300">
          <p className="text-sm font-bold">{error}</p>
          <button onClick={() => setError(null)} className="mt-2 text-xs underline">Dismiss</button>
        </div>
      )}
    </div>
  );
};

export default CameraView;
