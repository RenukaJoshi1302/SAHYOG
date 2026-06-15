import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { Microscope, Upload, X, CheckCircle, AlertTriangle, Leaf, Pill, Shield, ChevronDown, ChevronUp, Loader2, History, ZoomIn } from 'lucide-react';
import { useEffect, useRef } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const SEVERITY_COLORS = {
  Low: 'text-green-400 bg-green-500/10 border-green-500/30',
  Medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  High: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
  Critical: 'text-red-400 bg-red-500/10 border-red-500/30'
};

function ResultSection({ title, items, icon: Icon, color }) {
  const [open, setOpen] = useState(true);
  if (!items?.length) return null;
  return (
    <div className="glass-light rounded-xl border border-sage-900/30 overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-4 hover:bg-sage-500/5 transition-colors">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
            <Icon className="w-4 h-4" />
          </div>
          <span className="font-semibold text-white text-sm">{title}</span>
          <span className="text-xs text-gray-500 bg-sage-900/40 px-2 py-0.5 rounded-full">{items.length}</span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <ul className="px-4 pb-4 space-y-2">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-sage-500 mt-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function DiseaseAnalysis() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [previewBase64, setPreviewBase64] = useState(null); // for print
  const [cropType, setCropType] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const f = acceptedFiles[0];
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return; }
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
    // Read as base64 so the print iframe can embed it
    const reader = new FileReader();
    reader.onload = (e) => setPreviewBase64(e.target.result);
    reader.readAsDataURL(f);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] }, maxFiles: 1
  });

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const clearImage = () => {
    setFile(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setPreviewBase64(null);
    setResult(null);
  };

  const analyze = async () => {
    if (!file) return toast.error('Please upload an image first');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      if (cropType) formData.append('cropType', cropType);
      const { data } = await api.post('/disease/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      // Attach base64 preview so history shows the image
      setResult({ ...data, imageBase64: previewBase64 });
      loadHistory();
      toast.success('Analysis complete!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const loadHistory = async () => {
    setLoadingHistory(true);
    try {
      const { data } = await api.get('/disease/history?limit=5');
      setHistory(data.analyses);
    } catch {
      toast.error('Failed to load history');
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const res = result?.result;

  const printReport = () => {
    if (!res) return;
    const date = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });

    const sectionHtml = (title, icon, items, bgColor) => {
      if (!items || items.length === 0) return '';
      return `
        <div class="section">
          <div class="section-header" style="background:${bgColor}">
            <span>${icon}</span><strong>${title}</strong>
          </div>
          <ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>`;
    };

    const sevColor = res.severity === 'Low' ? '#4d8550' : res.severity === 'Medium' ? '#d97706' : res.severity === 'High' ? '#ea580c' : '#dc2626';

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <title>SAHYOG Crop Disease Report</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0;}
    body{font-family:'Segoe UI',Arial,sans-serif;color:#1a1a1a;background:#fff;padding:28px;}
    .header{display:flex;align-items:center;justify-content:space-between;border-bottom:3px solid #4d8550;padding-bottom:14px;margin-bottom:20px;}
    .logo-area{display:flex;align-items:center;gap:12px;}
    .logo{width:46px;height:46px;background:linear-gradient(135deg,#4d8550,#6ea06d);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px;}
    .logo-text h1{font-size:20px;color:#4d8550;font-weight:800;letter-spacing:-0.5px;}
    .logo-text p{font-size:11px;color:#888;}
    .date-label{font-size:11px;color:#aaa;text-align:right;}
    .hero{display:grid;grid-template-columns:1fr 1.2fr;gap:20px;margin-bottom:20px;align-items:start;}
    .crop-img{width:100%;height:210px;object-fit:cover;border-radius:12px;border:2px solid #e0e0e0;}
    .no-img{width:100%;height:210px;background:#f0f7f0;border-radius:12px;border:2px dashed #4d8550;display:flex;align-items:center;justify-content:center;color:#4d8550;font-size:13px;}
    .diagnosis{background:${res.isHealthy ? '#f0fff4' : '#fff8f8'};border:2px solid ${res.isHealthy ? '#4d8550' : '#e53e3e'};border-radius:12px;padding:18px;}
    .badge{display:inline-block;padding:3px 11px;border-radius:999px;font-size:11px;font-weight:700;background:${res.isHealthy ? '#4d8550' : '#e53e3e'};color:#fff;margin-bottom:8px;}
    .disease-name{font-size:19px;font-weight:800;color:#111;margin-bottom:10px;line-height:1.3;}
    .meta-row{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px;}
    .meta{background:#f5f5f5;border-radius:8px;padding:8px 12px;text-align:center;min-width:70px;}
    .meta .val{font-size:18px;font-weight:800;color:#4d8550;}
    .meta .lbl{font-size:10px;color:#888;margin-top:2px;}
    .sev{display:inline-block;padding:3px 11px;border-radius:999px;font-size:11px;font-weight:700;background:${sevColor};color:#fff;}
    .info-box{font-size:12px;color:#555;line-height:1.6;padding:10px;background:#f9f9f9;border-radius:8px;margin-top:8px;border-left:3px solid #4d8550;}
    .sections{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:6px;}
    .section{border:1px solid #e8e8e8;border-radius:10px;overflow:hidden;break-inside:avoid;}
    .section-header{display:flex;align-items:center;gap:8px;padding:9px 13px;font-size:12px;font-weight:700;color:#333;}
    .section ul{list-style:none;padding:10px 13px;}
    .section ul li{font-size:12px;color:#444;padding:4px 0 4px 14px;border-bottom:1px solid #f5f5f5;position:relative;line-height:1.5;}
    .section ul li:last-child{border-bottom:none;}
    .section ul li::before{content:'●';color:#4d8550;font-size:8px;position:absolute;left:0;top:6px;}
    .footer{margin-top:28px;padding-top:10px;border-top:1px solid #eee;font-size:10px;color:#bbb;text-align:center;line-height:1.6;}
    @media print{body{padding:0;} @page{margin:10mm;size:A4;}}
  </style>
</head>
<body>
  <div class="header">
    <div class="logo-area">
      <div class="logo">🌱</div>
      <div class="logo-text">
        <h1>SAHYOG</h1>
        <p>AI Crop Disease Analysis Report</p>
      </div>
    </div>
    <div class="date-label">Report Date:<br/><strong>${date}</strong></div>
  </div>

  <div class="hero">
    ${previewBase64 ? `<img src="${previewBase64}" class="crop-img" alt="Uploaded crop"/>` : `<div class="no-img">📷 No image preview</div>`}
    <div class="diagnosis">
      <span class="badge">${res.isHealthy ? '✓ Healthy Plant' : '⚠ Disease Detected'}</span>
      <div class="disease-name">${res.disease}</div>
      <div class="meta-row">
        <div class="meta"><div class="val">${res.confidence}%</div><div class="lbl">AI Confidence</div></div>
        ${res.severity && !res.isHealthy ? `<div class="meta"><div class="val"><span class="sev">${res.severity}</span></div><div class="lbl">Severity</div></div>` : ''}
        ${cropType ? `<div class="meta"><div class="val" style="font-size:13px;">${cropType}</div><div class="lbl">Crop Type</div></div>` : ''}
      </div>
      ${res.additionalInfo ? `<div class="info-box">${res.additionalInfo}</div>` : ''}
    </div>
  </div>

  <div class="sections">
    ${sectionHtml('Symptoms Observed', '🔍', res.symptoms, '#fffbeb')}
    ${sectionHtml('Root Causes', '🌿', res.causes, '#fff5f0')}
    ${sectionHtml('Treatment Steps', '💊', res.treatment, '#eff6ff')}
    ${sectionHtml('Prevention Measures', '🛡️', res.prevention, '#f0fff4')}
    ${sectionHtml('Recommended Medicines', '🧪', res.medicines, '#fdf4ff')}
    ${sectionHtml('Fertilizer Guide', '🌾', res.fertilizers, '#fffbf0')}
  </div>

  <div class="footer">
    © 2026 SAHYOG · AI-Powered Smart Farming Platform for Maharashtra Farmers<br/>
    This report is AI-generated and should be verified by a qualified local agronomist before taking action.
  </div>
  <script>window.onload=function(){window.print();}<\/script>
</body>
</html>`;

    // Use a hidden iframe so no new tab opens
    const iframe = document.createElement('iframe');
    iframe.style.cssText = 'position:fixed;top:-9999px;left:-9999px;width:1px;height:1px;border:none;';
    document.body.appendChild(iframe);
    iframe.contentDocument.open();
    iframe.contentDocument.write(html.replace('<script>window.onload=function(){window.print();}<\/script>', ''));
    iframe.contentDocument.close();
    setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      setTimeout(() => document.body.removeChild(iframe), 1000);
    }, 300);
  };



  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-rose-600/10 border border-red-500/20 rounded-2xl flex items-center justify-center">
              <Microscope className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold text-white">Crop Disease AI</h1>
              <p className="text-gray-400 text-sm">Upload a plant photo for instant AI diagnosis</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-4">
            {/* Dropzone */}
            {!preview ? (
              <motion.div
                {...getRootProps()}
                className={`relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 ${
                  isDragActive
                    ? 'border-sage-400 bg-sage-500/10'
                    : 'border-sage-900/50 hover:border-sage-500/50 hover:bg-sage-500/5'
                }`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <input {...getInputProps()} />
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-sage-500/10 border border-sage-500/20 rounded-2xl flex items-center justify-center mx-auto">
                    <Upload className={`w-8 h-8 ${isDragActive ? 'text-sage-400' : 'text-gray-500'}`} />
                  </div>
                  <div>
                    <p className="text-gray-300 font-semibold text-lg">
                      {isDragActive ? 'Drop your image here' : 'Upload crop image'}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">Drag & drop or click to browse</p>
                    <p className="text-gray-600 text-xs mt-2">JPEG, PNG, WebP · Max 5MB</p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative rounded-2xl overflow-hidden border border-sage-900/30"
              >
                <img src={preview} alt="Uploaded crop" className="w-full h-72 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <button
                  onClick={clearImage}
                  className="absolute top-3 right-3 w-8 h-8 bg-black/60 hover:bg-red-500/80 rounded-full flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
                <div className="absolute bottom-3 left-3 text-sm text-white/80">{file?.name}</div>
              </motion.div>
            )}

            {/* Crop type input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Crop Type <span className="text-gray-600">(optional)</span></label>
              <input
                value={cropType}
                onChange={e => setCropType(e.target.value)}
                className="input-field"
                placeholder="e.g., Tomato, Wheat, Cotton..."
              />
            </div>

            <button
              onClick={analyze}
              disabled={!file || loading}
              className="w-full btn-primary flex items-center justify-center gap-3 py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing with AI...</>
              ) : (
                <><Microscope className="w-5 h-5" /> Analyze Disease</>
              )}
            </button>

            {loading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-xl p-4 text-center">
                <div className="flex items-center justify-center gap-3 text-sage-400">
                  <div className="w-2 h-2 bg-sage-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-sage-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-sage-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <p className="text-gray-400 text-sm mt-2">AI is examining your crop image...</p>
              </motion.div>
            )}
          </div>

          {/* Results Section */}
          <div>
            <AnimatePresence mode="wait">
              {!result && !loading && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center border border-sage-900/30 min-h-[400px]"
                >
                  <div className="w-16 h-16 bg-sage-500/10 rounded-2xl flex items-center justify-center mb-4">
                    <Leaf className="w-8 h-8 text-sage-400" />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-gray-300 mb-2">Upload & Analyze</h3>
                  <p className="text-gray-500 text-sm max-w-xs">
                    Upload a clear photo of your crop to detect diseases, get treatment advice, and fertilizer recommendations.
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-3 w-full">
                    {['Disease ID', 'Treatment', 'Prevention'].map((item) => (
                      <div key={item} className="glass-light rounded-xl p-3 text-center">
                        <div className="text-xs text-gray-400">{item}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {result && res && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <div className="flex justify-end mb-4">
                    <button onClick={printReport} className="btn-secondary text-sm px-4 py-2 flex items-center gap-2">
                      🖨️ Print Report
                    </button>
                  </div>
                  {/* Disease header */}
                  <div className={`glass rounded-2xl p-5 border ${res.isHealthy ? 'border-green-500/30' : 'border-red-500/20'}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {res.isHealthy ? (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          ) : (
                            <AlertTriangle className="w-5 h-5 text-red-400" />
                          )}
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${res.isHealthy ? 'text-green-400 bg-green-500/10 border-green-500/30' : 'text-red-400 bg-red-500/10 border-red-500/30'}`}>
                            {res.isHealthy ? 'Healthy' : 'Disease Detected'}
                          </span>
                        </div>
                        <h2 className="text-xl font-display font-bold text-white">{res.disease}</h2>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-2xl font-display font-bold text-white">{res.confidence}%</div>
                        <div className="text-xs text-gray-500">Confidence</div>
                      </div>
                    </div>

                    {res.severity && !res.isHealthy && (
                      <div className="mt-3">
                        <span className={`text-xs font-medium px-3 py-1 rounded-full border ${SEVERITY_COLORS[res.severity]}`}>
                          {res.severity} Severity
                        </span>
                      </div>
                    )}

                    {/* Confidence bar */}
                    <div className="mt-3">
                      <div className="h-1.5 bg-sage-900/50 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${res.confidence}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className={`h-full rounded-full ${res.isHealthy ? 'bg-green-500' : 'bg-red-400'}`}
                        />
                      </div>
                    </div>
                  </div>

                  {res.additionalInfo && (
                    <div className="glass-light rounded-xl p-4 border border-sage-900/30 text-sm text-gray-300 leading-relaxed">
                      {res.additionalInfo}
                    </div>
                  )}

                  <ResultSection title="Symptoms" items={res.symptoms} icon={AlertTriangle} color="bg-yellow-500/10 text-yellow-400" />
                  <ResultSection title="Causes" items={res.causes} icon={Leaf} color="bg-orange-500/10 text-orange-400" />
                  <ResultSection title="Treatment Steps" items={res.treatment} icon={Pill} color="bg-blue-500/10 text-blue-400" />
                  <ResultSection title="Prevention" items={res.prevention} icon={Shield} color="bg-sage-500/10 text-sage-400" />
                  {res.medicines?.length > 0 && <ResultSection title="Recommended Medicines" items={res.medicines} icon={Pill} color="bg-purple-500/10 text-purple-400" />}
                  {res.fertilizers?.length > 0 && <ResultSection title="Fertilizer Recommendations" items={res.fertilizers} icon={Leaf} color="bg-earth-500/10 text-earth-400" />}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* History */}
        {history.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-12">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center gap-2 text-gray-300 hover:text-white mb-4 transition-colors"
            >
              <History className="w-5 h-5 text-sage-400" />
              <span className="font-semibold">Recent Analyses</span>
              {showHistory ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            <AnimatePresence>
              {showHistory && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  {history.map((item) => (
                    <div key={item._id} className="glass rounded-xl p-4 border border-sage-900/30 hover:border-sage-500/30 transition-colors">
                      <div className="flex items-start gap-3">
                        {(item.imageBase64 || item.imageUrl) ? (
                          <img src={item.imageBase64 || item.imageUrl} alt="" className="w-16 h-16 object-cover rounded-lg flex-shrink-0 border border-sage-900/30" />
                        ) : (
                          <div className="w-16 h-16 rounded-lg flex-shrink-0 bg-gradient-to-br from-sage-900/60 to-forest-800/60 border border-sage-900/30 flex items-center justify-center">
                            <Microscope className="w-7 h-7 text-sage-600" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className={`text-xs font-medium mb-1 ${item.analysisResult?.isHealthy ? 'text-green-400' : 'text-red-400'}`}>
                            {item.analysisResult?.isHealthy ? '✓ Healthy' : '⚠ Disease'}
                          </div>
                          <p className="text-sm font-semibold text-white truncate">{item.analysisResult?.disease || 'Unknown'}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{item.cropType || 'Unknown crop'}</p>
                          <p className="text-xs text-gray-600 mt-1">{new Date(item.createdAt).toLocaleDateString('en-IN')}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
