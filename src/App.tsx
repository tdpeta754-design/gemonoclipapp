import React, { useState, useEffect } from 'react';
import { 
  Video, 
  Clapperboard, 
  FileText, 
  Share2, 
  FolderHeart, 
  Sparkles, 
  Play, 
  Pause, 
  Volume2, 
  ArrowRight, 
  Plus, 
  Check, 
  Trash2, 
  Download, 
  ExternalLink, 
  Copy, 
  Image as ImageIcon,
  Clock,
  ArrowUp,
  RotateCcw,
  Sliders,
  HelpCircle
} from 'lucide-react';
import { 
  ProductVideoBlueprint, 
  StoryboardScene, 
  VideoToStoryboardResult, 
  ScriptwriterResult, 
  SocialPostResult, 
  LibraryItem 
} from './types';

export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<'create-video' | 'video-to-storyboard' | 'scriptwriter' | 'social-post' | 'library'>('create-video');
  
  // Library State
  const [library, setLibrary] = useState<LibraryItem[]>([]);

  // Local Storage and Initial Seed for Library
  useEffect(() => {
    const stored = localStorage.getItem('geminiclip_library');
    if (stored) {
      try {
        setLibrary(JSON.parse(stored));
      } catch (e) {
        // use default seeds
        initializeSeedLibrary();
      }
    } else {
      initializeSeedLibrary();
    }
  }, []);

  const saveLibraryToStorage = (updated: LibraryItem[]) => {
    setLibrary(updated);
    localStorage.setItem('geminiclip_library', JSON.stringify(updated));
  };

  const initializeSeedLibrary = () => {
    const seeds: LibraryItem[] = [
      {
        id: 'seed-1',
        type: 'video',
        title: 'Bộ sạc pin dự phòng không dây MagSafe VoltCharge',
        date: '2026-06-21',
        thumbnailUrl: 'https://images.unsplash.com/photo-1609100411649-5ee45b9b867c?q=80&w=600&auto=format&fit=crop',
        data: {
          title: 'VoltCharge Magsafe Slim Block',
          brand: 'VoltCharge',
          price: '650,000 VND',
          description: 'Sạc dự phòng không dây thông minh siêu dính',
          targetAudience: 'Người trẻ năng động, tín đồ công nghệ',
          marketingAngle: 'Thiết kế tinh xảo dán hít nam châm thông minh',
          keyUSPs: ['Hít nam châm siêu chắc chắn', 'Sạc siêu nhanh 20W PD', 'Mỏng chỉ 9mm bằng nhôm'],
          viralHooks: ['Dừng lại 3 giây nếu điện thoại bạn nhanh hết pin!'],
          storyboard: [
            {
              sceneNumber: 1,
              visualDescription: "Cảnh rắc rối tháo gỡ dây sạc lòng thòng bực bội của một cô gái trẻ chụp cận cảnh.",
              imagePrompt: "Frustrated young girl untangling messy charging cables, studio background",
              voiceoverTextVN: "Mệt mỏi vì mớ dây sạc lòng thòng vướng víu dính vào nhau?",
              durationSec: 5,
              bgmNotes: "Nhạc dồn dập, sfx lạo xạo",
              captionText: "SẠC DÂY QUÁ RƯỜM RÀ?!"
            },
            {
              sceneNumber: 2,
              visualDescription: "Một thiết bị pin sạc không dây cực mỏng hít chặt vào mặt sau điện thoại phát sáng xanh lá.",
              imagePrompt: "Sleek wireless pocket charger magnetically attaching to premium phone, glowing battery icon",
              voiceoverTextVN: "Chuyển sang một chạm nhẹ nhàng nâng tầm công nghệ sạc đỉnh cao ngay hôm nay.",
              durationSec: 7,
              bgmNotes: "Nhạc EDM năng lượng sôi động",
              captionText: "CHỈ MỘT CHẠM NHẸ NHÀNG"
            }
          ],
          voiceActorLanguage: 'Vietnamese',
          totalDuration: 12
        }
      }
    ];
    saveLibraryToStorage(seeds);
  };

  // --- TAB 1: AI Sáng tạo Video state & handlers ---
  const [createVideoSubTab, setCreateVideoSubTab] = useState<'link' | 'image'>('link');
  const [productLink, setProductLink] = useState('');
  const [videoTone, setVideoTone] = useState('Hào hứng, cuốn hút');
  const [videoDuration, setVideoDuration] = useState('30s');
  // For Product Photo mode
  const [selectedDemoImage, setSelectedDemoImage] = useState<number | null>(null);
  const [customImageText, setCustomImageText] = useState('Bộ tai nghe không dây AuraVoice Studio');
  
  const demoImages = [
    { id: 1, name: 'Sạc không dây VoltCharge', url: 'https://images.unsplash.com/photo-1609100411649-5ee45b9b867c?q=80&w=400&auto=format&fit=crop', hint: 'Pin sạc dự phòng không dây VoltCharge cực sang' },
    { id: 2, name: 'Tai nghe AuraVoice Pro', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop', hint: 'Tai nghe chống ồn chủ động AuraVoice Pro' },
    { id: 3, name: 'Serum Snail dường ẩm', url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400&auto=format&fit=crop', hint: 'Tinh chất serum phục hồi da ốc sên SnailCosmetics' },
    { id: 4, name: 'Bình lắc Cyclone ShakeFit', url: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=400&auto=format&fit=crop', hint: 'Bình xịt shaker thông minh tự động cốc tập thể thao' }
  ];

  const presetLinks = [
    { name: 'TikTok Shop - Tai Nghe', url: 'https://tiktok.com/shop/auravoice-headphone-premium-deal' },
    { name: 'Amazon US - MagSafe Charger', url: 'https://amazon.com/dp/B08L5P1A75-voltcharge-pocket-magnetic' },
    { name: 'Kalodata Trend - Skincare', url: 'https://kalodata.com/product/snail-glow-essence-beauty' }
  ];

  const [loadingVideo, setLoadingVideo] = useState(false);
  const [videoBlueprint, setVideoBlueprint] = useState<ProductVideoBlueprint | null>(null);

  // Video Simulator Player State
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [playProgress, setPlayProgress] = useState(0); // 0 to 100
  const [showVoiceSettings, setShowVoiceSettings] = useState(true); // Default open to highlight the new feature
  const [activeVoiceLanguage, setActiveVoiceLanguage] = useState('vi-VN-Male');

  // --- Multi-Model Custom Voice Settings State ---
  const [selectedVoiceModelId, setSelectedVoiceModelId] = useState<'thanhthao' | 'quockhanh' | 'minhtri' | 'huonggiang'>('thanhthao');
  const [browserVoices, setBrowserVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedBrowserVoiceName, setSelectedBrowserVoiceName] = useState<string>('');
  const [voiceSpeed, setVoiceSpeed] = useState<number>(1.05);
  const [voicePitch, setVoicePitch] = useState<number>(1.05);
  const [voiceVolume, setVoiceVolume] = useState<number>(0.95);
  const [voiceEnhancements, setVoiceEnhancements] = useState<string[]>(['noise-reduction', 'auto-gain']);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [voiceSearchQuery, setVoiceSearchQuery] = useState<string>('');
  const [voiceTesterText, setVoiceTesterText] = useState<string>('Sản phẩm này thật sự thay đổi trò chơi sạc không dây! Vô cùng tiện lợi.');

  // Premium AI Voice Models Definition
  const PREMIUM_AI_VOICES = [
    {
      id: 'thanhthao',
      name: 'Thanh Thảo AI',
      gender: 'Nữ',
      accent: 'Miền Bắc',
      style: 'Truyền cảm, chuyên nghiệp',
      tags: ['Làm đẹp / Mỹ phẩm', 'Thời trang', 'Nước hoa'],
      description: 'Giọng đọc mượt mà, đầy sức sống, ngữ điệu truyền cảm tự nhiên xuất sắc. Phù hợp cho thương hiệu cao cấp.',
      color: 'from-pink-500 to-rose-400'
    },
    {
      id: 'quockhanh',
      name: 'Quốc Khánh AI',
      gender: 'Nam',
      accent: 'Miền Nam',
      style: 'Hào sảng, năng động, dứt khoát',
      tags: ['Đồ công nghệ', 'Gia dụng', 'Thể thao'],
      description: 'Giọng đọc đầm ấm, nhịp điệu nhanh giật gân đầy cuốn hút. Hoàn hảo để giới thiệu sản phẩm xe, công nghệ.',
      color: 'from-blue-600 to-cyan-500'
    },
    {
      id: 'minhtri',
      name: 'Minh Trí AI',
      gender: 'Nam',
      accent: 'Miền Bắc',
      style: 'Trẻ trung, dí dỏm, review',
      tags: ['Đồ ăn / Thức uống', 'Đồ tiện ích', 'Hài hước'],
      description: 'Giọng đọc tự tin, hài hước lôi cuốn kiểu vlogger và TikToker xu hướng. Dễ tạo tương tác kích thích mua sắm.',
      color: 'from-amber-500 to-orange-400'
    },
    {
      id: 'huonggiang',
      name: 'Hương Giang AI',
      gender: 'Nữ',
      accent: 'Miền Trung',
      style: 'Dịu dàng, chân thực, đáng tin',
      tags: ['Chăm sóc gia đình', 'Mẹ & Bé', 'Sức khỏe'],
      description: 'Giọng nữ ấm áp đặc trưng, ngữ điệu trung thực tạo uy tín và độ tin cậy tuyệt đối với người tiêu dùng lớn tuổi.',
      color: 'from-emerald-500 to-teal-400'
    }
  ];

  // Initialize available browser voices
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        setBrowserVoices(voices);
        
        // Auto-detect best Vietnamese voice model
        if (voices.length > 0) {
          const viVoice = voices.find(v => v.lang.toLowerCase().includes('vi'));
          if (viVoice) {
            setSelectedBrowserVoiceName(viVoice.name);
          } else {
            // Find any natural sounding voices or microsoft online names
            const onlineNatural = voices.find(v => v.name.toLowerCase().includes('natural') || v.name.toLowerCase().includes('neural'));
            if (onlineNatural) {
              setSelectedBrowserVoiceName(onlineNatural.name);
            } else {
              setSelectedBrowserVoiceName(voices[0].name);
            }
          }
        }
      };

      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  // Sync selected voice model settings on change
  useEffect(() => {
    // Dynamic adjustment of rate/pitch to match predefined speaker styles
    if (selectedVoiceModelId === 'thanhthao') {
      setVoiceSpeed(1.05);
      setVoicePitch(1.1);
    } else if (selectedVoiceModelId === 'quockhanh') {
      setVoiceSpeed(1.1);
      setVoicePitch(0.9);
    } else if (selectedVoiceModelId === 'minhtri') {
      setVoiceSpeed(1.15);
      setVoicePitch(1.0);
    } else if (selectedVoiceModelId === 'huonggiang') {
      setVoiceSpeed(0.98);
      setVoicePitch(1.05);
    }
  }, [selectedVoiceModelId]);

  // Triggering video creation
  const handleCreateVideo = async (inputLinkOrPic?: string) => {
    setLoadingVideo(true);
    setVideoBlueprint(null);
    setCurrentSceneIndex(0);
    setIsPlaying(false);
    setPlayProgress(0);

    let payloadUrl = productLink;
    if (createVideoSubTab === 'image') {
      const selected = demoImages.find(img => img.id === selectedDemoImage);
      payloadUrl = selected ? selected.hint : customImageText;
    } else if (inputLinkOrPic) {
      payloadUrl = inputLinkOrPic;
    }

    if (!payloadUrl) {
      payloadUrl = 'https://tiktok.com/shop/magsafe-charger-premium';
    }

    try {
      const response = await fetch('/api/analyze-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: payloadUrl,
          isImageMode: createVideoSubTab === 'image',
          options: {
            tone: videoTone,
            duration: videoDuration
          },
          mockImageName: selectedDemoImage ? demoImages.find(img => img.id === selectedDemoImage)?.name : ""
        })
      });
      const data = await response.json();
      setVideoBlueprint(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingVideo(false);
    }
  };

  // Video playback loop simulator
  useEffect(() => {
    let interval: any = null;
    if (isPlaying && videoBlueprint && videoBlueprint.storyboard.length > 0) {
      const currentScene = videoBlueprint.storyboard[currentSceneIndex];
      const durationMs = (currentScene.durationSec || 5) * 1000;
      const stepMs = 100;
      let elapsed = 0;

      // Speak current scene's voiceover once at scene start
      handlePreviewVoice(currentScene.voiceoverTextVN);

      interval = setInterval(() => {
        elapsed += stepMs;
        const percentage = Math.min((elapsed / durationMs) * 100, 100);
        setPlayProgress(percentage);

        if (elapsed >= durationMs) {
          clearInterval(interval);
          setPlayProgress(0);
          if (currentSceneIndex < videoBlueprint.storyboard.length - 1) {
            setCurrentSceneIndex(prev => prev + 1);
          } else {
            // loop to start
            setCurrentSceneIndex(0);
          }
        }
      }, stepMs);
    } else {
      clearInterval(interval);
      if (!isPlaying && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSceneIndex, videoBlueprint]);

  // Handle Text To Speech using browser engine & selected options
  const handlePreviewVoice = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Auto assign language
      utterance.lang = 'vi-VN';

      // Attach selected browser voice if specified
      if (selectedBrowserVoiceName) {
        const foundVoice = browserVoices.find(v => v.name === selectedBrowserVoiceName);
        if (foundVoice) {
          utterance.voice = foundVoice;
        }
      } else {
        // Fallback search for a Vietnamese voice
        const viVoice = browserVoices.find(v => v.lang.includes('vi') || v.lang.includes('VI'));
        if (viVoice) {
          utterance.voice = viVoice;
        }
      }

      // Configure based on sliders + selected AI Persona multipliers
      const toneSpeedModifier = selectedVoiceModelId === 'minhtri' ? 1.12 : (selectedVoiceModelId === 'thanhthao' ? 1.05 : 1.0);
      utterance.rate = voiceSpeed * toneSpeedModifier * 0.95; 
      utterance.pitch = voicePitch;
      utterance.volume = voiceVolume;

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      alert('Trình duyệt của bạn không hỗ trợ speechSynthesis. Hãy bật quyền nói hoặc nâng cấp phần cứng để chạy giọng đọc AI.');
    }
  };

  // Save creation to library
  const handleSaveToLibrary = (type: 'video' | 'storyboard' | 'script', title: string, dataObj: any) => {
    const newItem: LibraryItem = {
      id: 'item-' + Date.now(),
      type,
      title,
      date: new Date().toISOString().split('T')[0],
      thumbnailUrl: type === 'video' && dataObj.storyboard?.[0]
        ? `https://images.unsplash.com/photo-1609100411649-5ee45b9b867c?q=80&w=400&auto=format&fit=crop`
        : `https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=400&auto=format&fit=crop`,
      data: dataObj
    };
    const updated = [newItem, ...library];
    saveLibraryToStorage(updated);
    
    // Quick success toast simulation
    const btn = document.getElementById('btn-save-indicator');
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = `<span class="flex items-center gap-1 text-green-600 font-bold"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg> Đã lưu</span>`;
      setTimeout(() => {
        btn.innerHTML = orig;
      }, 2000);
    }
  };


  // --- TAB 2: Video sang Storyboard state & handlers ---
  const [videoToStoryboardInput, setVideoToStoryboardInput] = useState('');
  const [loadingStoryboard, setLoadingStoryboard] = useState(false);
  const [storyboardResult, setStoryboardResult] = useState<VideoToStoryboardResult | null>(null);

  const demoIdeas = [
    "Một video TikTok 30 giây review về chiếc cốc giữ nhiệt inox màu xanh pastel cực kỳ nhẹ, lắc mạnh không rỉ nước.",
    "Video giới thiệu bàn chải điện sạc nhanh thông thái, có cảm biến rung báo chuyển vùng răng sau mỗi 30 giây.",
    "Clip unboxing hộp phấn nước trang điểm mịn lì bền màu suốt 12 tiếng không bị mốc phấn."
  ];

  const handleCreateStoryboard = async (textIdea?: string) => {
    const promptText = textIdea || videoToStoryboardInput;
    if (!promptText) return;
    setLoadingStoryboard(true);
    setStoryboardResult(null);

    try {
      const response = await fetch('/api/video-to-storyboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoDesc: promptText })
      });
      const data = await response.json();
      setStoryboardResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingStoryboard(false);
    }
  };


  // --- TAB 3: Trình viết kịch bản AI state & handlers ---
  const [scriptProductName, setScriptProductName] = useState('');
  const [scriptTone, setScriptTone] = useState('Hào hứng, chốt đơn');
  const [scriptDuration, setScriptDuration] = useState('45 giây');
  const [scriptKeywords, setScriptKeywords] = useState('mã giảm giá, miễn phí vận chuyển, giới hạn số lượng');
  const [loadingScript, setLoadingScript] = useState(false);
  const [scriptResult, setScriptResult] = useState<ScriptwriterResult | null>(null);

  const demoScriptProducts = [
    { name: 'Đèn ngủ phi hành gia chiếu dải ngân hà 3D', kw: 'chuẩn phòng chill, phi hành gia, đổi 8 màu cực ảo' },
    { name: 'Tinh chất dưỡng tóc bưởi dừa kiềm dầu xơ rối', kw: 'bông tóc xù, tóc mọc tua tủa, thơm mùi kẹo ngọt' },
    { name: 'Kính râm chống tia UV gấp gọn cực tiện lợi', kw: 'bảo vệ mắt, gấp siêu gọn đút túi xách, mùa hè nắng cháy' }
  ];

  const handleGenerateScript = async (productDetails?: typeof demoScriptProducts[0]) => {
    const name = productDetails ? productDetails.name : scriptProductName;
    const kw = productDetails ? productDetails.kw : scriptKeywords;
    
    if (productDetails) {
      setScriptProductName(productDetails.name);
      setScriptKeywords(productDetails.kw);
    }

    if (!name) return;
    setLoadingScript(true);
    setScriptResult(null);

    try {
      const response = await fetch('/api/scriptwriter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: name,
          tone: scriptTone,
          duration: scriptDuration,
          keywords: kw
        })
      });
      const data = await response.json();
      setScriptResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingScript(false);
    }
  };


  // --- TAB 4: Đăng tải MXH state & handlers ---
  const [mxhTitle, setMxhTitle] = useState('');
  const [mxhDesc, setMxhDesc] = useState('');
  const [mxhKeywords, setMxhKeywords] = useState('mã freeship, tiktok review');
  const [loadingMxh, setLoadingMxh] = useState(false);
  const [mxhResult, setMxhResult] = useState<SocialPostResult[] | null>(null);

  const presetMxhProducts = [
    { title: 'Bàn di chuột sưởi ấm mùa Đông thông minh', desc: 'Sợi carbon tỏa nhiệt đều 3 mức điều chỉnh, an toàn chống rò điện.' },
    { title: 'Máy hút mụn đầu đen mini chân không Aura', desc: 'Có 3 đầu hút thay thế, tích hợp camera kết nối app mượt mà trên iPhone.' }
  ];

  const handleGenerateMxh = async (preset?: typeof presetMxhProducts[0]) => {
    const title = preset ? preset.title : mxhTitle;
    const desc = preset ? preset.desc : mxhDesc;

    if (preset) {
      setMxhTitle(preset.title);
      setMxhDesc(preset.desc);
    }

    if (!title) return;
    setLoadingMxh(true);
    setMxhResult(null);

    try {
      const response = await fetch('/api/mxh-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description: desc,
          keywords: mxhKeywords
        })
      });
      const data = await response.json();
      setMxhResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingMxh(false);
    }
  };


  return (
    <div className="bg-white flex h-screen w-full overflow-hidden text-gray-800 font-sans" id="applet-container">
      
      {/* 2A. LEFT SIDEBAR */}
      <aside className="w-64 border-r border-gray-100 flex flex-col h-full bg-white select-none shrink-0" id="aside-sidebar">
        
        {/* LOGO */}
        <div className="p-8 pb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center shadow-md transition-transform hover:scale-105">
              <div className="relative w-5 h-5 flex items-center justify-center">
                <span className="absolute w-2.5 h-2.5 border-2 border-white rounded-full"></span>
                <span className="absolute w-4 h-4 border border-white/50 rounded-full animate-ping opacity-50"></span>
              </div>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-gray-900 block">Geminiclip</span>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block -mt-1">Google AI Suite</span>
            </div>
          </div>
        </div>

        {/* NAVIGATION MENUS */}
        <nav className="flex-grow px-4 space-y-1.5 overflow-y-auto">
          <div className="text-[10px] uppercase font-bold tracking-widest text-gray-400 px-4 mb-2">Công cụ AI</div>
          
          <button 
            onClick={() => setActiveTab('create-video')}
            className={`w-full sidebar-item flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'create-video' ? 'active-sidebar' : 'text-gray-500 hover:bg-gray-50'}`}
            id="nav-create-video"
          >
            <Video className="w-5 h-5 shrink-0" />
            <div className="text-left flex-1">
              <span>AI Sáng tạo Video</span>
              <span className="block text-[10px] font-normal opacity-70">Từ link & ảnh</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-orange-400"></span>
          </button>

          <button 
            onClick={() => setActiveTab('video-to-storyboard')}
            className={`w-full sidebar-item flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'video-to-storyboard' ? 'active-sidebar' : 'text-gray-500 hover:bg-gray-50'}`}
            id="nav-storyboard"
          >
            <Clapperboard className="w-5 h-5 shrink-0" />
            <div className="text-left flex-1">
              <span>Video sang Storyboard</span>
              <span className="block text-[10px] font-normal opacity-70">Chuyển ý tưởng thô</span>
            </div>
          </button>

          <button 
            onClick={() => setActiveTab('scriptwriter')}
            className={`w-full sidebar-item flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'scriptwriter' ? 'active-sidebar' : 'text-gray-500 hover:bg-gray-50'}`}
            id="nav-scriptwriter"
          >
            <FileText className="w-5 h-5 shrink-0" />
            <div className="text-left flex-1">
              <span>Trình viết kịch bản AI</span>
              <span className="block text-[10px] font-normal opacity-70">Hỗ trợ tự động thoại</span>
            </div>
          </button>

          <button 
            onClick={() => setActiveTab('social-post')}
            className={`w-full sidebar-item flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'social-post' ? 'active-sidebar' : 'text-gray-500 hover:bg-gray-50'}`}
            id="nav-social-post"
          >
            <Share2 className="w-5 h-5 shrink-0" />
            <div className="text-left flex-1">
              <span>Đăng tải MXH</span>
              <span className="block text-[10px] font-normal opacity-70">Viral caption & hashtag</span>
            </div>
          </button>

          <div className="pt-4 text-[10px] uppercase font-bold tracking-widest text-gray-400 px-4 mb-2">Lưu trữ chuyên nghiệp</div>

          <button 
            onClick={() => setActiveTab('library')}
            className={`w-full sidebar-item flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'library' ? 'active-sidebar' : 'text-gray-500 hover:bg-gray-50'}`}
            id="nav-library"
          >
            <FolderHeart className="w-5 h-5 shrink-0" />
            <div className="text-left flex-1 flex items-center justify-between">
              <span>Thư viện</span>
              <span className="bg-gray-150 text-gray-600 px-2 py-0.5 rounded-md text-[10px] font-bold">{library.length}</span>
            </div>
          </button>

        </nav>

        {/* ACCOUNT STATUS */}
        <div className="p-6 mt-auto border-t border-gray-50">
          <div className="bg-gray-50 p-4 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 via-orange-400 to-yellow-300 shadow p-[1.5px]">
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden">
                  <span className="text-xs font-bold text-gray-900">PRO</span>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-900">Tài khoản Pro</p>
                <p className="text-[10px] text-gray-500 font-medium">976/1000 Video Còn Lại</p>
              </div>
            </div>
            
            <div className="w-full bg-gray-200 h-1.5 rounded-full mb-3 overflow-hidden">
              <div className="bg-black h-1.5 rounded-full" style={{ width: '97.6%' }}></div>
            </div>

            <button 
              onClick={() => alert("Tài khoản của bạn đã được nâng cấp lên Enterprise Pro quyền lực vô hạn!")}
              className="w-full py-2.5 bg-white border border-gray-200 rounded-xl text-[11px] font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-900 hover:text-white transition-colors duration-200"
            >
              Nâng cấp ngay
            </button>
          </div>
        </div>
      </aside>


      {/* 2B. WORKSPACE MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-full bg-white overflow-y-auto relative">
        
        {/* TOP STATUS AND INTEGRATION BADGE */}
        <header className="px-8 py-5 border-b border-gray-100 flex items-center justify-between bg-white/80 backdrop-blur sticky top-0 z-10 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Hệ thống AI Studio Đã kết nối</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-xs text-gray-400">
              Mã máy: <code className="bg-gray-50 px-1.5 py-0.5 rounded text-gray-700 border border-gray-100">gemini-3.5-flash</code>
            </div>
            {library.length > 0 && (
              <button 
                onClick={() => setActiveTab('library')}
                className="flex items-center gap-1.5 bg-gray-50 hover:bg-gray-100 text-xs text-gray-700 px-3 py-1.5 rounded-lg border border-gray-200 transition-colors"
              >
                <FolderHeart className="w-3.5 h-3.5 text-rose-500" />
                <span>Xem Kho Thư Viện ({library.length})</span>
              </button>
            )}
          </div>
        </header>


        {/* TAB WORKSPACE ROUTER */}
        
        {/* TAB 1: AI SÁNG TẠO VIDEO */}
        {activeTab === 'create-video' && (
          <div className="max-w-4xl mx-auto w-full px-8 py-10 flex-grow flex flex-col">
            
            {/* Header Title */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-[11px] font-bold text-gray-600 px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                <Sparkles className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                <span>Thương Mại Điện Tử Xu Hướng Mới</span>
              </div>
              <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-3" id="page-primary-title">
                AI Sáng tạo Video
              </h1>
              <p className="text-lg text-gray-500 font-light max-w-lg mx-auto">
                Một liên kết sản phẩm, tạo ngay video bán hàng
              </p>
            </div>

            {/* Input & Form Control Area */}
            <div className="w-full bg-white border border-gray-100 rounded-3xl p-6 shadow-sm mb-12">
              
              {/* Tabs Link vs Image */}
              <div className="flex justify-center gap-8 mb-6 border-b border-gray-150 pb-2">
                <button 
                  onClick={() => setCreateVideoSubTab('link')}
                  className={`text-sm font-semibold pb-4 -mb-[18px] transition-all relative ${createVideoSubTab === 'link' ? 'text-black border-b-2 border-black' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  Link sản phẩm
                </button>
                <button 
                  onClick={() => setCreateVideoSubTab('image')}
                  className={`text-sm font-semibold pb-4 -mb-[18px] transition-all relative ${createVideoSubTab === 'image' ? 'text-black border-b-2 border-black' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  Ảnh sản phẩm
                </button>
              </div>

              {/* Sub-Tab 1: Link Sản phẩm Input */}
              {createVideoSubTab === 'link' && (
                <div className="space-y-4">
                  <div className="relative group">
                    <div className="input-focus border border-gray-200 focus-within:border-black rounded-2xl p-2 flex items-center transition-all bg-white hover:border-gray-300">
                      <div className="pl-4 pr-1 text-gray-400 font-semibold select-none text-sm">Https://</div>
                      <input 
                        type="text" 
                        value={productLink}
                        onChange={(e) => setProductLink(e.target.value)}
                        placeholder="Dán liên kết từ TikTok Shop, Amazon (US, UK, JP, DE) hoặc Kalodata..." 
                        className="flex-grow bg-transparent border-none outline-none text-sm py-3 px-1 text-gray-800 placeholder-gray-300"
                      />
                      
                      <button 
                        onClick={() => handleCreateVideo()}
                        disabled={loadingVideo}
                        className="ml-2 w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center hover:bg-neutral-800 active:scale-95 transition-all shadow-md shrink-0 disabled:opacity-50"
                        title="Tạo kịch bản & storyboard"
                        id="btn-trigger-generate"
                      >
                        {loadingVideo ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                          <ArrowUp className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Preset Quick Links helper */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Chọn nhanh link mẫu để test:</span>
                    {presetLinks.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setProductLink(p.url);
                          handleCreateVideo(p.url);
                        }}
                        className="text-xs bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-150 px-2.5 py-1 rounded-lg transition-colors hover:text-black"
                      >
                        ⚡ {p.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 2: Ảnh sản phẩm Upload / Selection */}
              {createVideoSubTab === 'image' && (
                <div className="space-y-5">
                  <div className="text-center p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <p className="text-xs text-gray-500 mb-3">Chọn hình ảnh sản phẩm mẫu sắc nét từ thư viện bên dưới để AI tự bóc tách và viết video:</p>
                    
                    <div className="grid grid-cols-4 gap-3">
                      {demoImages.map((img) => (
                        <div 
                          key={img.id}
                          onClick={() => {
                            setSelectedDemoImage(img.id);
                            setCustomImageText(img.hint);
                          }}
                          className={`cursor-pointer rounded-xl overflow-hidden border-2 relative transition-all ${selectedDemoImage === img.id ? 'border-black scale-102 ring-2 ring-gray-100' : 'border-transparent opacity-70 hover:opacity-100'}`}
                        >
                          <img src={img.url} alt={img.name} className="w-full h-16 object-cover" />
                          <div className="p-1.5 bg-white text-[9px] font-bold truncate text-gray-700 text-center border-t border-gray-100">
                            {img.name}
                          </div>
                          {selectedDemoImage === img.id && (
                            <div className="absolute top-1 right-1 bg-black text-white p-0.5 rounded-full">
                              <Check className="w-2.5 h-2.5" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Custom Description text */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Mô tả sản phẩm (giúp AI hiểu bức ảnh):</label>
                    <input 
                      type="text"
                      className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 outline-none focus:border-black transition-all"
                      value={customImageText}
                      onChange={(e) => setCustomImageText(e.target.value)}
                      placeholder="VD: Tai nghe bluetooth AuraVoice Pro màu trắng tuyết sang trọng..."
                    />
                  </div>

                  {/* Create Button */}
                  <div className="flex justify-end pt-1">
                    <button
                      onClick={() => handleCreateVideo()}
                      disabled={loadingVideo || !selectedDemoImage}
                      className="w-full bg-black hover:bg-neutral-800 text-white rounded-xl py-3 text-sm font-bold flex items-center justify-center gap-2 transition-all shadow disabled:opacity-50"
                    >
                      {loadingVideo ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>AI đang phân tích sản phẩm và tách nền ảnh...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
                          <span>Tạo kịch bản Video từ ảnh chọn</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Advanced Creative Settings Accordion (Collapsible) */}
              <div className="mt-5 pt-5 border-t border-gray-100 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
                  <div className="flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-gray-400" />
                    <span>Cấu hình giọng nói & Kịch bản AI</span>
                  </div>
                  <span className="text-[10px] text-green-500 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span>
                    Sẵn sàng
                  </span>
                </div>

                {/* Speaker Persona Row */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-extrabold text-neutral-500 uppercase tracking-wider">Người Thuyết Minh AI:</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {PREMIUM_AI_VOICES.map((v) => (
                      <div 
                        key={v.id}
                        onClick={() => setSelectedVoiceModelId(v.id as any)}
                        className={`cursor-pointer p-2.5 rounded-xl border text-left transition-all ${selectedVoiceModelId === v.id ? 'border-black bg-neutral-900 text-white shadow-md' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold block truncate">{v.name}</span>
                          <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded ${selectedVoiceModelId === v.id ? 'bg-white/20 text-white' : 'bg-neutral-100 text-neutral-600'}`}>{v.accent}</span>
                        </div>
                        <p className={`text-[9px] mt-1 line-clamp-1 ${selectedVoiceModelId === v.id ? 'text-gray-300' : 'text-gray-500'}`}>{v.style}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Tone giọng đọc thuyết minh:</label>
                    <select 
                      value={videoTone}
                      onChange={(e) => setVideoTone(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-xs text-gray-700 font-medium outline-none focus:border-black"
                    >
                      <option value="Hào hứng, cuốn hút">🔥 Hào hứng, giật gân, cuốn hút</option>
                      <option value="Đồng cảm, chia sẻ tâm sự">🌸 Đồng cảm, sẻ chia chân thành (Review thực tế)</option>
                      <option value="Hài hước, dí dỏm cực mạnh">😎 Hài hước, dí dỏm vui nhộn</option>
                      <option value="Chuyên nghiệp, sâu sắc tự sự">💼 Chuyên nghiệp, sâu sắc, đáng tin cậy</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Thời lượng mục tiêu:</label>
                    <select 
                      value={videoDuration}
                      onChange={(e) => setVideoDuration(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 text-xs text-gray-700 font-medium outline-none focus:border-black"
                    >
                      <option value="30s">30 giây (Tối ưu cho Tiktok / Reels)</option>
                      <option value="60s">60 giây (Đầy đủ tính năng, kịch tính)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Bottom Support Badge List */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Hỗ trợ lọc link:</span>
                  <div className="flex gap-2">
                    <span className="platform-badge bg-gray-50 text-gray-500 border border-gray-200 text-[10px] px-2.5 py-1 rounded-full font-bold">TikTok Shop</span>
                    <span className="platform-badge bg-gray-50 text-gray-500 border border-gray-200 text-[10px] px-2.5 py-1 rounded-full font-bold">Amazon US/JP/UK</span>
                    <span className="platform-badge bg-gray-50 text-gray-500 border border-gray-200 text-[10px] px-2.5 py-1 rounded-full font-bold">Kalodata</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    if (library.length > 0) {
                      setVideoBlueprint(library[0].data);
                    } else {
                      alert("Chưa có video nháp trong thư viện! Vui lòng dán link và tạo mới trước.");
                    }
                  }}
                  className="flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/>
                  </svg>
                  Thêm từ Thư viện
                </button>
              </div>

            </div>


            {/* LOADING SCREEN IN WORKPLACE */}
            {loadingVideo && (
              <div className="w-full bg-neutral-900 text-white rounded-3xl p-12 text-center flex flex-col items-center justify-center space-y-4 animate-pulse">
                <div className="relative">
                  <span className="w-16 h-16 rounded-full border-4 border-white/20 border-t-amber-400 animate-spin block"></span>
                  <Sparkles className="w-6 h-6 text-amber-300 absolute top-5 left-5 animate-bounce" />
                </div>
                <h3 className="text-xl font-bold tracking-tight">AI đang bóc tách phân tích dữ liệu bán hàng...</h3>
                <p className="text-xs text-gray-400 max-w-md">
                  Vui lòng chờ khoảng 3-5 giây. Google Gemini AI đang cào dữ liệu hình ảnh, chiết xuất USP, viết kịch bản phân cảnh chuẩn TikTok viral và thiết lập kịch bản video.
                </p>
                <div className="flex gap-2 pt-2">
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-gray-300 font-bold uppercase">Cào Hình ảnh</span>
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-gray-300 font-bold uppercase">Phân Tích USP</span>
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-gray-300 font-bold uppercase">Sinh Kịch Bản Nói</span>
                </div>
              </div>
            )}


            {/* VIDEO GENERATION INTERACTIVE RESULTS */}
            {videoBlueprint && !loadingVideo && (
              <div className="space-y-8 animate-fadeIn" id="builder-results-block">
                
                {/* Product Bio Summary bar */}
                <div className="bg-neutral-900 text-white rounded-3xl p-8 shadow-xl">
                  <div className="flex justify-between items-start gap-4 flex-wrap pb-6 border-b border-white/10">
                    <div>
                      <span className="text-[10px] bg-white/10 text-amber-300 px-3 py-1 rounded-full font-bold uppercase tracking-wider mb-2 inline-block">
                        Kết quả tạo video thành công 🎉
                      </span>
                      <h2 className="text-3xl font-extrabold tracking-tight">{videoBlueprint.title}</h2>
                      <p className="text-sm font-medium text-gray-400 mt-1">Thương hiệu: <span className="text-white">{videoBlueprint.brand || 'Chính hãng'}</span> | Giá bán: <span className="text-white">{videoBlueprint.price || 'Khuyến nghị'}</span></p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button 
                        id="btn-save-indicator"
                        onClick={() => handleSaveToLibrary('video', videoBlueprint.title, videoBlueprint)}
                        className="bg-white hover:bg-gray-100 text-black text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all outline-none"
                      >
                        <FolderHeart className="w-4 h-4 text-rose-500" />
                        <span>Lưu vào Thư viện</span>
                      </button>

                      <button 
                        onClick={() => {
                          const json = JSON.stringify(videoBlueprint, null, 2);
                          const blob = new Blob([json], { type: 'application/json' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `${videoBlueprint.title.replace(/\s+/g, '-').toLowerCase()}-blueprint.json`;
                          a.click();
                        }}
                        className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-2.5 rounded-xl flex items-center gap-1.5 transition-all"
                        title="Tải kịch bản JSON"
                      >
                        <Download className="w-4 h-4" />
                        <span>Tải về</span>
                      </button>
                    </div>
                  </div>

                  {/* Smart Marketing Data Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">🎯 Khách hàng mục tiêu</h3>
                      <p className="text-xs text-gray-100 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5">
                        {videoBlueprint.targetAudience}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">💡 Góc độ truyền thông</h3>
                      <p className="text-xs text-gray-100 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5">
                        {videoBlueprint.marketingAngle}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">⚡ Điểm bán hàng cốt lõi (USP)</h3>
                      <div className="space-y-1 bg-white/5 p-3 rounded-xl border border-white/5">
                        {videoBlueprint.keyUSPs.map((usp, idx) => (
                          <div key={idx} className="text-xs text-gray-200 flex items-start gap-1">
                            <span className="text-green-400 font-bold">✓</span>
                            <span>{usp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Viral Hooks Alert panel */}
                  <div className="mt-6 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-center gap-3">
                    <span className="text-2xl">🔥</span>
                    <div>
                      <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">Tiêu đề dán chữ giật gân (3 Giây đầu thu hút)</h4>
                      <p className="text-xs text-gray-200 italic mt-0.5">
                        "{videoBlueprint.viralHooks?.[0] || 'Dừng lại 3 giây để cứu nguy phong cách của bạn!'}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* THE MAIN INTERACTIVE MULTIMEDIA PRESENTMENT PLAYER */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left block (Lg: 5): The live simulated video feed player */}
                  <div className="lg:col-span-5 bg-black rounded-3xl p-4 shadow-xl border border-gray-800 flex flex-col justify-between aspect-[9/16] min-h-[500px] relative overflow-hidden group">
                    
                    {/* Scene Background Thumbnail image */}
                    <div className="absolute inset-0 z-0">
                      <img 
                        src={`https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=600&auto=format&fit=crop`}
                        alt="Background ambiance placeholder" 
                        className="w-full h-full object-cover opacity-15 filter blur-sm"
                      />
                      {videoBlueprint.storyboard[currentSceneIndex] && (
                        <div className="absolute inset-0 bg-neutral-950/80 flex flex-col items-center justify-center p-6 text-center">
                          {/* Rich generated mock representation based on prompt keywords to feel like real video rendering */}
                          <div className="w-full aspect-video rounded-xl overflow-hidden shadow-lg border border-white/15 my-auto relative bg-neutral-900 group-hover:scale-102 transition-transform duration-300">
                            
                            {/* Simulate search or direct unspash images to give high premium artistic visual */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3 z-10">
                              <span className="text-[9px] bg-black/60 backdrop-blur text-white font-bold px-2 py-0.5 rounded-full inline-block mr-auto uppercase tracking-wide">
                                Cảnh {videoBlueprint.storyboard[currentSceneIndex].sceneNumber} (Minh Họa)
                              </span>
                            </div>

                            {/* Dynamically search unsplash images for best product display match based on item type or prompt */}
                            <img 
                              src={
                                videoBlueprint.title.toLowerCase().includes("magsafe") || videoBlueprint.title.toLowerCase().includes("sạc")
                                  ? (currentSceneIndex === 0 
                                      ? 'https://images.unsplash.com/photo-1622445262465-2481c4574875?q=80&w=400&auto=format&fit=crop'
                                      : 'https://images.unsplash.com/photo-1609100411649-5ee45b9b867c?q=80&w=400&auto=format&fit=crop')
                                  : videoBlueprint.title.toLowerCase().includes("tai nghe") || videoBlueprint.title.toLowerCase().includes("headphone")
                                  ? (currentSceneIndex === 0
                                      ? 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=400&auto=format&fit=crop'
                                      : 'https://images.unsplash.com/photo-1481207604374-43cb4d5a1b32?q=80&w=400&auto=format&fit=crop')
                                  : videoBlueprint.title.toLowerCase().includes("serum") || videoBlueprint.title.toLowerCase().includes("mỹ phẩm")
                                  ? (currentSceneIndex === 0
                                      ? 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=400&auto=format&fit=crop'
                                      : 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400&auto=format&fit=crop')
                                  : 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&auto=format&fit=crop'
                              } 
                              alt="Generated frame placeholder"
                              className="w-full h-full object-cover transition-transform"
                            />
                          </div>

                          {/* Detail Visual Action */}
                          <div className="text-[11px] text-gray-400 mt-3 px-4 italic leading-snug">
                            " {videoBlueprint.storyboard[currentSceneIndex].visualDescription} "
                          </div>
                        </div>
                      )}
                    </div>

                    {/* TOP CONTROLS */}
                    <div className="z-10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
                        <span className="text-[11px] font-bold tracking-widest text-white uppercase bg-black/40 px-2 py-0.5 rounded backdrop-blur">
                          ĐANG CHẾ BIẾN VIDEO ...
                        </span>
                      </div>

                      <div className="text-white text-xs font-bold bg-black/40 px-2.5 py-1 rounded backdrop-blur flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-300" />
                        <span>Tổng {videoBlueprint.totalDuration || '30'} Giây</span>
                      </div>
                    </div>

                    {/* CENTER PLAYER LOGO MARK */}
                    <div className="z-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white scale-95 group-hover:scale-100 hover:bg-white hover:text-black transition-all"
                      >
                        {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current pl-1" />}
                      </button>
                    </div>

                    {/* BOTTOM DYNAMIC TEXT OVERLAYS & CAPTION */}
                    <div className="z-10 mt-auto space-y-4">
                      
                      {/* Subtitled overlay (The caption written directly across screen) */}
                      <div className="bg-black/70 backdrop-blur-sm border border-neutral-700/30 p-4 rounded-2xl text-center shadow-lg">
                        <span className="text-[9px] font-bold text-amber-400 uppercase tracking-widest block mb-1">
                          Hiển thị chữ chạy (Subtitles)
                        </span>
                        <p className="text-sm font-black text-white uppercase tracking-wider animate-bounce">
                          {videoBlueprint.storyboard[currentSceneIndex]?.captionText || "..."}
                        </p>
                      </div>

                      {/* Music Visualizer Waves to simulate Background Music (BGM) */}
                      <div className="flex items-center justify-between text-[11px] text-gray-300 bg-black/40 backdrop-blur px-3 py-2 rounded-xl">
                        <div className="flex items-center gap-1">
                          <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                          <span className="font-semibold text-white truncate max-w-[120px]">
                            {videoBlueprint.storyboard[currentSceneIndex]?.bgmNotes || 'EDM Beats'}
                          </span>
                        </div>
                        
                        {/* Interactive Sound equalizer simulation bars */}
                        <div className="flex gap-0.5 items-end h-3">
                          <span className={`w-0.5 bg-amber-400 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} style={{ height: isPlaying ? '90%' : '20%', transition: 'height 0.1s' }}></span>
                          <span className={`w-0.5 bg-amber-400 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} style={{ height: isPlaying ? '50%' : '40%', transition: 'height 0.15s' }}></span>
                          <span className={`w-0.5 bg-amber-400 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} style={{ height: isPlaying ? '100%' : '10%', transition: 'height 0.12s' }}></span>
                          <span className={`w-0.5 bg-amber-400 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} style={{ height: isPlaying ? '30%' : '30%', transition: 'height 0.18s' }}></span>
                        </div>
                      </div>

                      {/* Time-Scrubbing player indicators */}
                      <div className="space-y-2">
                        <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-amber-400 h-1.5 rounded-full transition-all duration-100" 
                            style={{ width: `${playProgress}%` }}
                          ></div>
                        </div>

                        <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase">
                          <span>Phân cảnh {currentSceneIndex + 1}/{videoBlueprint.storyboard.length}</span>
                          <span>{videoBlueprint.storyboard[currentSceneIndex]?.durationSec}s</span>
                        </div>
                      </div>

                      {/* Control buttons */}
                      <div className="grid grid-cols-3 gap-2">
                        <button 
                          onClick={() => {
                            setCurrentSceneIndex(0);
                            setPlayProgress(0);
                          }}
                          className="bg-white/10 hover:bg-white/20 text-white rounded-xl py-2 text-xs font-bold transition-all flex items-center justify-center gap-1"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Reset</span>
                        </button>

                        <button 
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="col-span-2 bg-amber-400 hover:bg-amber-300 text-black rounded-xl py-2 text-xs font-black transition-all flex items-center justify-center gap-1 shadow-lg"
                        >
                          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                          <span>{isPlaying ? "Tạm Dừng" : "Bắt đầu Xem thử"}</span>
                        </button>
                      </div>

                    </div>
                  </div>


                  {/* Right block (Lg: 7): The granular storyboard timeline and edits */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-gray-150">
                      <div className="flex items-center gap-2">
                        <Clapperboard className="w-5 h-5 text-neutral-900" />
                        <h3 className="text-lg font-bold">Kịch Bản Phân Cảnh (Storyboard-by-Scene)</h3>
                      </div>

                      <div className="text-xs text-gray-500 font-semibold">
                        Tone: <span className="text-black font-bold">{videoTone}</span>
                      </div>
                    </div>

                    {/* PREMIUM AI VOICE MASTER SUITE DECK - NEW HIGHER FIDELITY MIXER */}
                    <div className="bg-neutral-900 border border-neutral-800 text-white rounded-2xl p-5 shadow-2xl relative space-y-4">
                      {/* Studio indicators bar */}
                      <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                          </span>
                          <span className="font-mono text-[9px] uppercase tracking-widest text-green-400 font-extrabold">STUDIO MIXER DECK V2.1</span>
                        </div>
                        <span className="text-[10px] text-neutral-400 font-mono">Bản dịch máy: Neural AI</span>
                      </div>

                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-extrabold tracking-tight flex items-center gap-1.5 text-neutral-100">
                            <Sliders className="w-4 h-4 text-amber-400" />
                            <span>Bàn Trộn & Quản Lý Giọng Đọc AI Cao Cấp</span>
                          </h3>
                          <p className="text-[11px] text-neutral-400 mt-0.5">Tùy biến cao độ, cường độ và quét tìm mô hình giọng đọc tự nhiên nhất trong hệ thống.</p>
                        </div>
                      </div>

                      {/* Voice selection cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="voice-actors-mixer-grid">
                        {PREMIUM_AI_VOICES.map((v) => {
                          const isSelected = selectedVoiceModelId === v.id;
                          return (
                            <div 
                              key={v.id}
                              onClick={() => {
                                setSelectedVoiceModelId(v.id as any);
                                // Play sample voiceintro
                                let introText = "";
                                if (v.id === 'thanhthao') {
                                  introText = "Chào bạn! Tôi là Thanh Thảo, tôi sở hữu giọng đọc miền Bắc ấm áp, ngọt ngào, chất giọng dày chuẩn truyền thông.";
                                } else if (v.id === 'quockhanh') {
                                  introText = "Tôi là Quốc Khánh, giọng nam miền Nam hào sảng, tốc độ dứt khoát dồi dào năng lượng.";
                                } else if (v.id === 'minhtri') {
                                  introText = "Minh Trí xin chào! Giọng review dí dỏm, vui tươi trẻ trung chính là vũ khí độc quyền của tôi!";
                                } else if (v.id === 'huonggiang') {
                                  introText = "Mến chào bạn, tôi là Hương Giang. Giọng lồng tiếng miền Trung dịu dàng, chân chất mộc mạc.";
                                }
                                handlePreviewVoice(introText);
                              }}
                              className={`group cursor-pointer rounded-2xl border p-3.5 text-left transition-all hover:scale-[1.01] relative overflow-hidden ${
                                isSelected 
                                  ? 'border-amber-400 bg-neutral-800 ring-1 ring-amber-400' 
                                  : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700'
                              }`}
                            >
                              {/* Background ambient accent */}
                              <div className={`absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-gradient-to-tr ${v.color} opacity-10 group-hover:opacity-20 blur-md transition-opacity`}></div>
                              
                              <div className="flex items-center justify-between mb-1.5 relative z-10">
                                <div className="flex items-center gap-2">
                                  <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-tr ${v.color} shadow-sm`} />
                                  <span className="text-xs font-black text-neutral-100">{v.name}</span>
                                </div>
                                <span className={`text-[9px] font-black tracking-wider px-2 py-0.5 rounded-md ${
                                  isSelected ? 'bg-amber-400 text-neutral-950' : 'bg-neutral-800 text-neutral-400'
                                }`}>
                                  {v.accent}
                                </span>
                              </div>

                              <p className="text-[10.5px] text-neutral-300 font-medium leading-relaxed mb-2 relative z-10 line-clamp-2">
                                {v.description}
                              </p>

                              <div className="flex items-center justify-between relative z-10 pt-1 border-t border-neutral-900">
                                <div className="flex flex-wrap gap-1">
                                  {v.tags.map((tag, idx) => (
                                    <span key={idx} className="text-[8.5px] bg-neutral-950 text-neutral-400 px-1.5 py-0.5 rounded border border-neutral-800 font-semibold">{tag}</span>
                                  ))}
                                </div>
                                <button
                                  className={`rounded-full p-1.5 text-neutral-400 hover:text-white transition-colors border ${
                                    isSelected ? 'border-amber-400/40 bg-amber-400/10 text-amber-400' : 'border-neutral-800 bg-neutral-900'
                                  }`}
                                  onClick={(e) => e.stopPropagation()}
                                  title="Nghe giọng tự nhiên"
                                >
                                  <Volume2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Voice modifiers control panel */}
                      <div className="bg-neutral-950 rounded-xl p-4 border border-neutral-800/80 space-y-3.5">
                        <div className="flex items-center justify-between text-[11px] font-bold text-neutral-400 uppercase tracking-wider pb-1.5 border-b border-neutral-900">
                          <span>🛠️ Bộ Điều Biên & Tinh Chỉnh DSP</span>
                          <span className="text-[10px] text-amber-400 font-black">Thời gian thực (Live Synthesis)</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {/* Speed Controller */}
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[10.5px]">
                              <span className="text-neutral-400 font-semibold">Tốc độ (Speed):</span>
                              <span className="font-mono text-amber-400 font-bold">{voiceSpeed.toFixed(2)}x</span>
                            </div>
                            <input 
                              type="range"
                              min="0.6"
                              max="1.5"
                              step="0.05"
                              value={voiceSpeed}
                              onChange={(e) => setVoiceSpeed(parseFloat(e.target.value))}
                              className="w-full accent-amber-400 bg-neutral-800 h-1 rounded-lg cursor-pointer"
                            />
                            <div className="flex justify-between text-[8px] text-neutral-500 font-mono">
                              <span>Chậm (0.6)</span>
                              <span>Chuẩn</span>
                              <span>Nhanh (1.5)</span>
                            </div>
                          </div>

                          {/* Pitch Controller */}
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[10.5px]">
                              <span className="text-neutral-400 font-semibold">Cao độ (Pitch):</span>
                              <span className="font-mono text-amber-400 font-bold">{voicePitch.toFixed(2)}x</span>
                            </div>
                            <input 
                              type="range"
                              min="0.7"
                              max="1.3"
                              step="0.05"
                              value={voicePitch}
                              onChange={(e) => setVoicePitch(parseFloat(e.target.value))}
                              className="w-full accent-amber-400 bg-neutral-800 h-1 rounded-lg cursor-pointer"
                            />
                            <div className="flex justify-between text-[8px] text-neutral-500 font-mono">
                              <span>Trầm (0.7)</span>
                              <span>Trung thực</span>
                              <span>Bổng (1.3)</span>
                            </div>
                          </div>

                          {/* Sound Enhancement Toggles */}
                          <div className="space-y-1.5">
                            <span className="block text-[10.5px] text-neutral-400 font-semibold">Hậu kỳ nâng cao:</span>
                            <div className="flex flex-col gap-1.5">
                              <label className="flex items-center gap-1.5 text-[9.5px] text-neutral-300 font-medium cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  checked={voiceEnhancements.includes('noise-reduction')}
                                  onChange={(e) => {
                                    if (e.target.checked) setVoiceEnhancements([...voiceEnhancements, 'noise-reduction']);
                                    else setVoiceEnhancements(voiceEnhancements.filter(i => i !== 'noise-reduction'));
                                  }}
                                  className="rounded bg-neutral-800 border-neutral-700 text-amber-400 focus:ring-0 w-3 h-3"
                                />
                                <span className={voiceEnhancements.includes('noise-reduction') ? 'text-amber-400 font-bold' : ''}>Bộ kiểm soát rít & Tiếng thở 🗣️</span>
                              </label>

                              <label className="flex items-center gap-1.5 text-[9.5px] text-neutral-300 font-medium cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  checked={voiceEnhancements.includes('dynamic-gain')}
                                  onChange={(e) => {
                                    if (e.target.checked) setVoiceEnhancements([...voiceEnhancements, 'dynamic-gain']);
                                    else setVoiceEnhancements(voiceEnhancements.filter(i => i !== 'dynamic-gain'));
                                  }}
                                  className="rounded bg-neutral-800 border-neutral-700 text-amber-400 focus:ring-0 w-3 h-3"
                                />
                                <span className={voiceEnhancements.includes('dynamic-gain') ? 'text-amber-400 font-bold' : ''}>EQ Boost dải tần 24-bit 🎚️</span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Browser Scanning engine (Hardware TTS Detector dropdown and search bar) */}
                      <div className="bg-neutral-950 rounded-xl p-4 border border-neutral-800 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <label className="block text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                            🔍 Quét Mô hình Giọng đọc Thiết bị / Trình duyệt:
                          </label>
                          <span className="text-[10px] text-gray-500 font-mono">Đã quét thấy: <b className="text-white font-black">{browserVoices.length}</b> giọng</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input 
                            type="text"
                            placeholder="Nhập từ khóa tìm kiếm (vd: Microsoft, Google, vi_VN)..."
                            value={voiceSearchQuery}
                            onChange={(e) => setVoiceSearchQuery(e.target.value)}
                            className="w-full text-xs bg-neutral-900 border border-neutral-850 rounded-xl px-3 py-2 text-white outline-none focus:border-amber-400 font-medium placeholder-neutral-600"
                          />

                          <select 
                            value={selectedBrowserVoiceName}
                            onChange={(e) => setSelectedBrowserVoiceName(e.target.value)}
                            className="w-full text-xs bg-neutral-900 border border-neutral-850 rounded-xl p-2 text-white font-semibold outline-none focus:border-amber-400"
                          >
                            {/* Prioritize Vietnamese and Neural voices first */}
                            {browserVoices
                              .filter(v => v.name.toLowerCase().includes(voiceSearchQuery.toLowerCase()) || v.lang.toLowerCase().includes(voiceSearchQuery.toLowerCase()))
                              .map((v) => {
                                const isVi = v.lang.toLowerCase().includes('vi');
                                const isNeural = v.name.toLowerCase().includes('neural') || v.name.toLowerCase().includes('natural');
                                return (
                                  <option key={v.name} value={v.name}>
                                    {isVi ? '🇻🇳' : '🌐'} {v.name} ({v.lang}) {isNeural ? '[Neural Natural]' : ''}
                                  </option>
                                );
                              })}
                            {browserVoices.length === 0 && (
                              <option value="">Không tìm thấy mô hình ngoài mặc định</option>
                            )}
                          </select>
                        </div>
                        <p className="text-[9.5px] text-neutral-500 leading-snug">
                          *Để có âm thanh đỉnh cao tự nhiên nhất, hãy chạy ứng dụng trên trình duyệt Microsoft Edge hoặc Chrome và chọn mô hình có chứa chữ <b className="text-neutral-300">Natural</b> hoặc <b className="text-neutral-300">Neural</b> (ví dụ: "Google Tiếng Việt" hoặc "Microsoft HoaiMy Online Natural").
                        </p>
                      </div>

                      {/* Interactive sandbox space */}
                      <div className="bg-neutral-950/75 rounded-xl p-4 border border-neutral-850 flex flex-col sm:flex-row items-center gap-3">
                        <div className="flex-1 w-full space-y-1">
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase">Khung thử giọng nói tự do:</label>
                          <input 
                            type="text"
                            value={voiceTesterText}
                            onChange={(e) => setVoiceTesterText(e.target.value)}
                            className="w-full text-xs bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-white outline-none focus:border-amber-400"
                          />
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto pt-4 sm:pt-0">
                          {/* Live speaking bounce visualizer */}
                          {isSpeaking && (
                            <div className="flex items-end gap-1 px-3 h-8 bg-neutral-800 rounded-xl border border-neutral-800" title="Audio streaming active">
                              <span className="w-1 bg-green-400 rounded animate-[bounce_1.1s_infinite]" style={{ height: '70%' }} />
                              <span className="w-1 bg-green-400 rounded animate-[bounce_0.8s_infinite]" style={{ height: '100%' }} />
                              <span className="w-1 bg-green-400 rounded animate-[bounce_1.3s_infinite]" style={{ height: '50%' }} />
                              <span className="w-1 bg-green-400 rounded animate-[bounce_0.9s_infinite]" style={{ height: '80%' }} />
                              <span className="w-1 bg-green-400 rounded animate-[bounce_1.2s_infinite]" style={{ height: '60%' }} />
                            </div>
                          )}

                          <button 
                            onClick={() => handlePreviewVoice(voiceTesterText)}
                            className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-black rounded-xl transition-all shadow-md flex items-center gap-1.5 whitespace-nowrap"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Phát thử Mixer</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 max-h-[550px] overflow-y-auto pr-1">
                      {videoBlueprint.storyboard.map((scene, idx) => (
                        <div 
                          key={scene.sceneNumber}
                          onClick={() => {
                            setCurrentSceneIndex(idx);
                            setPlayProgress(0);
                          }}
                          className={`cursor-pointer border text-left p-5 rounded-2xl transition-all ${currentSceneIndex === idx ? 'border-black bg-neutral-50 ring-1 ring-black' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                        >
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-xs font-extrabold bg-black text-white px-2.5 py-0.5 rounded-lg">
                              Phân Cảnh {scene.sceneNumber} - ({scene.durationSec} giây)
                            </span>

                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePreviewVoice(scene.voiceoverTextVN);
                              }}
                              className="text-xs text-neutral-600 hover:text-black hover:bg-neutral-100 border border-gray-200 px-3 py-1 rounded-xl flex items-center gap-1 transition-all"
                              title="Đọc thử giọng nhân bản AI"
                            >
                              <Volume2 className="w-3.5 h-3.5 text-blue-500" />
                              <span>Đọc Thử AI</span>
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                            {/* Graphic instructions description */}
                            <div className="md:col-span-8 space-y-2.5">
                              <div>
                                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Hành động & Góc quay video:</h4>
                                <p className="text-xs text-gray-800 leading-relaxed font-medium mt-0.5">
                                  {scene.visualDescription}
                                </p>
                              </div>

                              <div className="bg-white border border-gray-150 p-2.5 rounded-xl">
                                <h4 className="text-[10px] font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1 mb-1">
                                  <span>Image Generation English Prompt (Từ khóa vẽ hình ảnh minh họa):</span>
                                </h4>
                                <code className="text-[10.5px] text-purple-600 font-mono block select-all break-words leading-tight bg-purple-50/40 p-2 rounded-lg border border-purple-100">
                                  {scene.imagePrompt}
                                </code>
                              </div>
                            </div>

                            {/* Narrator Voiceover text */}
                            <div className="md:col-span-4 bg-gray-50/80 p-3 rounded-xl border border-gray-150 space-y-1.5 flex flex-col justify-between">
                              <div>
                                <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Lời Thuyết Minh:</h4>
                                <p className="text-[11px] text-gray-700 font-bold leading-normal italic mt-1">
                                  "{scene.voiceoverTextVN}"
                                </p>
                              </div>

                              <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
                                <span className="text-[10px] text-gray-400">Caption dán:</span>
                                <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-black uppercase">
                                  {scene.captionText}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Options button */}
                    <div className="p-4 bg-gray-50 rounded-2xl flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <Sliders className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-500 font-semibold">Tải ảnh mẫu vẽ tự động cho phân cảnh?</span>
                      </div>
                      
                      <button 
                        onClick={() => {
                          alert(`Đã khởi tạo tiến trình vẽ tự động cho ${videoBlueprint.storyboard.length} cảnh nền bằng mô hình Imagen 3/Gemini. Ảnh sẽ được tự động đồng bộ vào video hoàn chỉnh!`);
                        }}
                        className="bg-black text-white px-4 py-2 rounded-xl font-bold hover:opacity-90 transition-all text-xs flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Tạo Mẫu Ảnh Tự Động</span>
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            )}


            {/* SECTION 3 STEPS TUTORIAL - ALWAYS SHOWN IN ARTISTIC MINIMAL THEME */}
            <div className="mt-20 border-t border-gray-100 pt-16">
              <div className="text-center mb-8">
                <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest pl-1 block mb-1">Cách Thức Hoạt Động</span>
                <h2 className="text-xl font-black">Chỉ 3 Bước Đơn Giản Nhận Ngay Video Viral</h2>
              </div>

              <div className="grid grid-cols-3 gap-12 w-full max-w-4xl mx-auto">
                <div className="text-center group">
                  <div className="w-12 h-12 bg-gray-50 group-hover:bg-black group-hover:text-white transition-all rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-400 shadow-sm border border-gray-100">
                    <span className="text-sm font-black">01</span>
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-2">Dán Link / Chọn Ảnh</h3>
                  <p className="text-[11px] text-gray-400 leading-relaxed max-w-[200px] mx-auto">
                    Hệ thống sẽ tự động cào ảnh sắc nét & thông số bán hàng thô từ link TikTok, Amazon, Kalodata.
                  </p>
                </div>

                <div className="text-center group">
                  <div className="w-12 h-12 bg-gray-50 group-hover:bg-black group-hover:text-white transition-all rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-400 shadow-sm border border-gray-100">
                    <span className="text-sm font-black">02</span>
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-2">Phân tích AI</h3>
                  <p className="text-[11px] text-gray-400 leading-relaxed max-w-[200px] mx-auto">
                    Gemini 3.5 viết kịch bản giật gân, phân chia storyboard tỉ mỉ, tối ưu hóa điểm bán hàng cốt lõi (USP).
                  </p>
                </div>

                <div className="text-center group">
                  <div className="w-12 h-12 bg-gray-50 group-hover:bg-black group-hover:text-white transition-all rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-400 shadow-sm border border-gray-100">
                    <span className="text-sm font-black">03</span>
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-2">Tạo Video</h3>
                  <p className="text-[11px] text-gray-400 leading-relaxed max-w-[200px] mx-auto">
                    Video thuyết minh tiếng Việt chuẩn giọng đọc lôi cuốn kết hợp nhạc nền bắt tai sẵn sàng để đăng bán hàng.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}


        {/* TAB 2: VIDEO SANG STORYBOARD */}
        {activeTab === 'video-to-storyboard' && (
          <div className="max-w-4xl mx-auto w-full px-8 py-10 flex-grow">
            
            <div className="text-center mb-10">
              <span className="text-[10px] bg-slate-100 text-slate-800 font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                Tái Thiết Kế Ý Tưởng Thô
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-3">
                Video sang Storyboard
              </h1>
              <p className="text-sm text-gray-500 font-light max-w-md mx-auto">
                Chuyển một ý tưởng thô sơ, lời nói của khách hoặc kịch bản chữ thô sơ thành một phân cảnh kịch tính sắc sảo.
              </p>
            </div>

            {/* Quick action boxes */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm mb-8">
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                Nhập ý tưởng video thô của bạn:
              </label>

              <textarea 
                value={videoToStoryboardInput}
                onChange={(e) => setVideoToStoryboardInput(e.target.value)}
                placeholder="VD: Một cô gái văn phòng ngồi trước laptop bị mỏi cổ mệt mỏi, sau đó đeo máy massage cổ thông minh thế hệ mới, da mặt bừng sảng khoái và quay trở lại làm việc tràn trề năng lượng..."
                className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm text-gray-800 focus:outline-none focus:border-black transition-all mb-4 resize-none"
              ></textarea>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mr-1">Ý tưởng mẫu nhanh:</span>
                  {demoIdeas.map((idea, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setVideoToStoryboardInput(idea);
                        handleCreateStoryboard(idea);
                      }}
                      className="text-[11px] bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-250 px-2.5 py-1 rounded-lg transition-colors truncate max-w-[150px]"
                      title={idea}
                    >
                      💡 Mẫu {idx + 1}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => handleCreateStoryboard()}
                  disabled={loadingStoryboard || !videoToStoryboardInput}
                  className="bg-black hover:bg-neutral-800 text-white rounded-xl px-5 py-3 text-xs font-bold flex items-center gap-2 transition"
                >
                  {loadingStoryboard ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>AI đang chuyển đổi...</span>
                    </>
                  ) : (
                    <>
                      <Clapperboard className="w-4 h-4" />
                      <span>Xây dựng Storyboard</span>
                    </>
                  )}
                </button>
              </div>
            </div>


            {/* STORYBOARD DURATION LOADER SCREEN */}
            {loadingStoryboard && (
              <div className="bg-neutral-900 text-white text-center rounded-3xl p-12 flex flex-col items-center justify-center space-y-3">
                <Clapperboard className="w-12 h-12 text-slate-400 animate-spin" />
                <h3 className="text-lg font-bold">Google Gemini đang cấu trúc hóa phân cảnh...</h3>
                <p className="text-xs text-gray-400 max-w-sm">Tự động viết lời thuyết minh, cấu hình góc quay máy ảnh, và viết prompt vẽ tranh minh họa cho từng phân đoạn.</p>
              </div>
            )}


            {/* STORYBOARD CONVERSION DISPLAY RESULTS */}
            {storyboardResult && !loadingStoryboard && (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6">
                  <div className="flex justify-between items-start gap-4 flex-wrap">
                    <div>
                      <span className="text-[10px] bg-slate-200 text-slate-800 font-bold px-2 py-0.5 rounded-full uppercase tracking-widest block mb-1.5 mr-auto">
                        Ý tưởng gốc đã chuyển thể vẹn toàn 🎬
                      </span>
                      <h3 className="text-xl font-extrabold text-neutral-900">
                        {storyboardResult.videoHeadline}
                      </h3>
                      <p className="text-xs text-gray-500 font-medium mt-1">
                        Sản phẩm phân tích thô: <span className="text-black italic">"{storyboardResult.sourceDesc}"</span>
                      </p>
                    </div>

                    <button 
                      onClick={() => handleSaveToLibrary('storyboard', storyboardResult.videoHeadline, storyboardResult)}
                      className="bg-black hover:bg-neutral-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow"
                    >
                      <FolderHeart className="w-4 h-4 text-rose-400" />
                      <span>Lưu Storyboard</span>
                    </button>
                  </div>

                  <div className="mt-4 p-4 bg-white border border-gray-150 rounded-xl">
                    <h4 className="text-xs font-extrabold uppercase text-gray-400 tracking-wider mb-1">💡 Đánh giá góc độ tiếp thị (Marketing):</h4>
                    <p className="text-xs text-gray-700 leading-relaxed font-medium">
                      {storyboardResult.marketingAnalysis}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="text-xs uppercase font-bold text-gray-400 tracking-widest pl-1">
                    Danh Sách Phân Cảnh Chi Tiết
                  </div>

                  {storyboardResult.scenes.map((scene) => (
                    <div 
                      key={scene.sceneNumber}
                      className="bg-white border border-gray-150 p-6 rounded-2xl flex flex-col md:flex-row gap-6 hover:border-neutral-800 transition-all duration-200 text-left"
                    >
                      <div className="md:w-1/12 shrink-0 flex flex-col items-center justify-center bg-gray-50 border border-gray-200 rounded-xl p-3 text-center">
                        <span className="text-xs font-extrabold text-gray-400">CẢNH</span>
                        <span className="text-2xl font-black text-black">{scene.sceneNumber}</span>
                        <span className="text-[10px] text-gray-500 font-bold mt-1 bg-white px-2 py-0.5 rounded border border-gray-150">{scene.durationSec}s</span>
                      </div>

                      <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Hình ảnh & Hành động quay:</h4>
                            <p className="text-xs text-gray-800 leading-relaxed font-semibold">
                              {scene.visualDescription}
                            </p>
                          </div>

                          <div className="bg-neutral-50 p-3 rounded-xl border border-neutral-100">
                            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Lời thoại thuyết minh AI (Voiceover):</h4>
                            <p className="text-xs text-gray-800 italic font-semibold">
                              "{scene.voiceoverTextVN}"
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-gray-100">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-purple-400 block mb-1">Prompt English để sinh ảnh minh họa:</span>
                            <code className="text-[10px] text-purple-600 font-mono block select-all break-words leading-tight bg-purple-50/50 p-2 rounded border border-purple-150">
                              {scene.imagePrompt}
                            </code>
                          </div>

                          <div className="flex flex-col justify-end text-xs text-gray-500">
                            <div>Chữ phụ đề (Caption): <span className="font-extrabold text-black uppercase">{scene.captionText}</span></div>
                            <div className="mt-1">Âm thanh / Nhạc nền: <span className="font-medium italic text-neutral-600">{scene.bgmNotes}</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

          </div>
        )}


        {/* TAB 3: TRÌNH VIẾT KỊCH BẢN AI */}
        {activeTab === 'scriptwriter' && (
          <div className="max-w-4xl mx-auto w-full px-8 py-10 flex-grow">
            
            <div className="text-center mb-10">
              <span className="text-[10px] bg-indigo-100 text-indigo-800 font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                Sáng Tạo Bản Thuyết Minh Thuyết Phục
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-3">
                Trình viết kịch bản AI
              </h1>
              <p className="text-sm text-gray-500 font-light max-w-md mx-auto">
                Tạo lời bình, kịch bản hội thoại đầy tính xúc cảm, châm ngòi sự tò mò để kích hoạt chuyển đổi đơn hàng E-commerce tốt nhất.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm mb-8 space-y-4">
              
              <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
                Thiết Lập Thông Tin Sản Phẩm
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Tên sản phẩm rực rỡ:</label>
                  <input 
                    type="text"
                    value={scriptProductName}
                    onChange={(e) => setScriptProductName(e.target.value)}
                    placeholder="VD: Đèn ngủ quả cầu pha lê vũ trụ 3D"
                    className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-800 outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Từ khóa bắt buộc đưa vào kịch bản:</label>
                  <input 
                    type="text"
                    value={scriptKeywords}
                    onChange={(e) => setScriptKeywords(e.target.value)}
                    placeholder="VD: mã freeship, giảm giá 30%, bảo hành hỏng hóc..."
                    className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-800 outline-none focus:border-black transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Tone giọng cảm xúc:</label>
                  <select
                    value={scriptTone}
                    onChange={(e) => setScriptTone(e.target.value)}
                    className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-800 outline-none focus:border-black transition-all"
                  >
                    <option value="Hào hứng, chốt đơn nhanh">🔥 Hào hứng, kích thích sự tò mò chốt đơn nhanh</option>
                    <option value="Dễ thương, tâm tình nhỏ to">❤️ Dễ thương, mộc mạc, tâm tình trải nghiệm</option>
                    <option value="Hài hước, phốt vui nhộn">😂 Hài hước, bạo lực kịch tính lôi cuốn</option>
                    <option value="Khoa học, so sánh chuyên sâu">🔬 Khoa học, lập luận logic so sánh ưu nhược điểm</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Thời lượng ước tính:</label>
                  <select
                    value={scriptDuration}
                    onChange={(e) => setScriptDuration(e.target.value)}
                    className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-800 outline-none focus:border-black transition-all"
                  >
                    <option value="30 giây">30 giây - Ngắn gọn, súc tích (1 trích dẫn)</option>
                    <option value="45 giây">45 giây - Tiêu chuẩn, kịch tính vừa phải</option>
                    <option value="60 giây">60 giây - Đầy đủ cấu trúc, kể chuyện (Storytelling)</option>
                  </select>
                </div>
              </div>

              {/* Preset buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-100">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Hàng mẫu hot:</span>
                  {demoScriptProducts.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleGenerateScript(p)}
                      className="text-[11px] bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200 px-3 py-1.5 rounded-xl transition-all"
                    >
                      📦 {p.name.split(' ').slice(0, 3).join(' ')}...
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => handleGenerateScript()}
                  disabled={loadingScript || !scriptProductName}
                  className="bg-black hover:bg-neutral-800 text-white rounded-xl px-6 py-3 text-xs font-bold flex items-center gap-2 transition"
                >
                  {loadingScript ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>AI đang dệt kịch bản...</span>
                    </>
                  ) : (
                    <>
                      <FileText className="w-4 h-4" />
                      <span>Viết Kịch Bản Toàn Văn</span>
                    </>
                  )}
                </button>
              </div>

            </div>


            {/* LOADER FOR SCRIPTWRITER */}
            {loadingScript && (
              <div className="bg-neutral-900 text-white text-center rounded-3xl p-12 flex flex-col items-center justify-center space-y-3">
                <FileText className="w-12 h-12 text-indigo-400 animate-bounce" />
                <h3 className="text-lg font-bold">Gemini AI Đang Biên Soạn Kịch Bản Đỉnh Cao...</h3>
                <p className="text-xs text-gray-400">Viết lời thoại chuẩn SEO, đặt các câu hook kích động người xem trong 3 giây vàng và phân tích tâm lý mua hàng.</p>
              </div>
            )}


            {/* SCRIPTWRITER RESULTS */}
            {scriptResult && !loadingScript && (
              <div className="space-y-6 animate-fadeIn">
                
                {/* Full verbal scripts panel */}
                <div className="bg-indigo-950 text-white rounded-3xl p-6 shadow-lg text-left">
                  <div className="flex justify-between items-start mb-4 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-[9px] bg-white/10 text-indigo-300 font-bold px-2 py-1 rounded uppercase tracking-wider block mb-1">
                        Văn Bản Thuyết Minh Đầy Đủ (Đọc Liền Mạch) 🎙️
                      </span>
                      <h4 className="text-xl font-extrabold">{scriptResult.productName}</h4>
                      <p className="text-[11px] text-indigo-300 font-medium">Tone: {scriptResult.tone} | Thời lượng lý tưởng: {scriptResult.targetDuration}</p>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(scriptResult.fullScript);
                          alert("Đã sao chép toàn bộ kịch bản thuyết minh vào bộ nhớ tạm!");
                        }}
                        className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all text-[11px]"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Sao chép</span>
                      </button>

                      <button 
                        onClick={() => handleSaveToLibrary('script', scriptResult.productName, scriptResult)}
                        className="bg-white text-indigo-950 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1 transition-all"
                      >
                        <FolderHeart className="w-3.5 h-3.5 text-rose-500" />
                        <span>Lưu Kịch Bản</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-gray-100 leading-relaxed italic bg-black/3c bg-black/20 p-5 rounded-2xl border border-white/5 font-serif select-all">
                    "{scriptResult.fullScript}"
                  </p>
                </div>

                {/* 3 Seconds Hooks list */}
                <div className="bg-white border border-gray-150 rounded-2xl p-6 text-left">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                    🔥 3 Câu Hook Tiêu Đề Đóng Dấu Đổi Gió Cực Khủng (Chọn 1 Cho Mở Đầu Video)
                  </h4>
                  <div className="space-y-2.5">
                    {scriptResult.hooks.map((hook, idx) => (
                      <div key={idx} className="flex gap-3 items-start bg-gray-50 p-3 rounded-xl border border-gray-200">
                        <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-lg shrink-0 mt-0.5">Hook {idx + 1}</span>
                        <p className="text-xs text-gray-800 font-bold italic">"{hook}"</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Granular scene list details */}
                <div className="space-y-3 text-left">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">
                    Trình Tự Triển Khai Video Chi Tiết
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {scriptResult.scenes.map((sc) => (
                      <div key={sc.number} className="bg-white border border-gray-200 p-5 rounded-2xl hover:border-black transition-all">
                        <div className="flex justify-between items-center mb-2.5">
                          <span className="text-xs bg-black text-white px-2 py-0.5 rounded font-bold">Phân cảnh {sc.number}</span>
                          <span className="text-[10px] text-gray-500 font-bold">{sc.duration} giây</span>
                        </div>
                        
                        <div className="space-y-2 text-xs">
                          <div>
                            <span className="font-extrabold text-gray-400 uppercase text-[9px] block">Hình ảnh/Quay chụp:</span>
                            <p className="text-gray-800 leading-normal font-medium">{sc.visual}</p>
                          </div>
                          
                          <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-150">
                            <span className="font-extrabold text-gray-400 uppercase text-[9px] block">Thuyết minh nói:</span>
                            <p className="text-gray-900 font-bold italic">"{sc.voiceover}"</p>
                          </div>

                          <div className="flex justify-between items-center text-[10px] pt-1.5 border-t border-gray-100">
                            <span className="text-gray-400">Hiển thị chữ:</span>
                            <span className="font-bold text-indigo-600 uppercase">{sc.caption}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </div>
        )}


        {/* TAB 4: ĐĂNG TẢI MXH */}
        {activeTab === 'social-post' && (
          <div className="max-w-4xl mx-auto w-full px-8 py-10 flex-grow">
            
            <div className="text-center mb-10">
              <span className="text-[10px] bg-amber-150 text-amber-900 bg-amber-50 border border-amber-200 font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                Quản lý & Tối ưu bài đăng
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-3">
                Đăng tải lên Mạng Xã Hội
              </h1>
              <p className="text-sm text-gray-500 font-light max-w-md mx-auto">
                Tạo lời dẫn Caption cực kỳ thu hẹp khoảng cách mua sắm sành điệu, kết hợp bộ hashtags xu hướng và đề xuất khung giờ vàng kích nổ lượt xem bài viết.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm mb-8 space-y-4">
              
              <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
                Thiết Lập Nội Dung Video Để AI Viết Mô Tả Đăng Bài
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Tiêu đề / Tên sản phẩm chính:</label>
                  <input 
                    type="text"
                    value={mxhTitle}
                    onChange={(e) => setMxhTitle(e.target.value)}
                    placeholder="VD: Ấm đun nước thủy tinh giữ nhiệt siêu tốc Xiaomi"
                    className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-800 outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Mô tả tóm lược hoặc ưu điểm nổi trội đặc trưng:</label>
                  <textarea 
                    value={mxhDesc}
                    onChange={(e) => setMxhDesc(e.target.value)}
                    placeholder="VD: Chất liệu thủy tinh borosilicate dày chịu nhiệt cao độ, dung tích 1.7 lít, đun siêu tốc trong 4 phút tự tắt nguồn khi sôi, có app kết nối điều chỉnh độ ấm thích hợp từ 45 - 90 độ."
                    className="w-full h-24 p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:outline-none focus:border-black transition-all resize-none"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Từ khóa chiến dịch:</label>
                  <input 
                    type="text"
                    value={mxhKeywords}
                    onChange={(e) => setMxhKeywords(e.target.value)}
                    placeholder="VD: mã freeship, xu hướng đồ gia dụng, xiaomi deal"
                    className="w-full text-xs bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-gray-800 outline-none focus:border-black transition-all"
                  />
                </div>
              </div>

              {/* Preset buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-100">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Hàng mẫu:</span>
                  {presetMxhProducts.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleGenerateMxh(p)}
                      className="text-[11px] bg-gray-50 hover:bg-gray-100 text-gray-600 border border-gray-200 px-3 py-1.5 rounded-xl transition-all"
                    >
                      🔥 Mẫu {idx + 1}: {p.title.substring(0, 15)}...
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => handleGenerateMxh()}
                  disabled={loadingMxh || !mxhTitle}
                  className="bg-black hover:bg-neutral-800 text-white rounded-xl px-6 py-3 text-xs font-bold flex items-center gap-2 transition"
                >
                  {loadingMxh ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>AI đang viết bài...</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>Tạo Caption Đăng Mạng Xã Hội</span>
                    </>
                  )}
                </button>
              </div>

            </div>


            {/* LOADING SCREEN */}
            {loadingMxh && (
              <div className="bg-neutral-900 text-white text-center rounded-3xl p-12 flex flex-col items-center justify-center space-y-3">
                <Share2 className="w-12 h-12 text-pink-400 animate-spin" />
                <h3 className="text-xl font-bold">Google AI đang tối ưu thuật toán bài viết...</h3>
                <p className="text-xs text-gray-400">Thiết lập bộ Hashtags thịnh hành tăng SEO lên trang thịnh hành của TikTok/Reels, chèn các biểu tượng cảm xúc kích thích click mua hàng.</p>
              </div>
            )}


            {/* MXH GENERATED ACTION RESULTS */}
            {mxhResult && !loadingMxh && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left animate-fadeIn">
                {mxhResult.map((post, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:border-black transition-all flex flex-col justify-between">
                    
                    <div>
                      {/* Platform header tab */}
                      <div className="flex justify-between items-center pb-3 border-b border-gray-100 mb-4">
                        <span className="text-sm font-black flex items-center gap-1.5 text-neutral-900">
                          {post.platform === 'TikTok' ? '🎵 TikTok Reels' : post.platform === 'Instagram' ? '📸 Instagram Bio' : '📘 Facebook Page'}
                        </span>

                        <span className="text-[10px] bg-red-50 text-red-600 border border-red-100 font-bold px-2 py-0.5 rounded-full uppercase">
                          Viral 98%
                        </span>
                      </div>

                      {/* Main Paragraph captions text */}
                      <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-150 mb-4">
                        <p className="text-xs text-gray-800 leading-relaxed font-medium select-all whitespace-pre-wrap">
                          {post.caption}
                        </p>
                      </div>

                      {/* Tags List */}
                      <div className="space-y-1.5 mb-4">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Thẻ Tags SEO:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {post.hashtags.map((tag, tIdx) => (
                            <span key={tIdx} className="text-[10.5px] text-blue-600 font-bold font-mono bg-blue-50 px-2 py-0.5 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>


                    {/* Posting guidelines */}
                    <div className="pt-4 border-t border-gray-100 space-y-3">
                      <div className="bg-amber-50 p-3 rounded-xl border border-amber-100/50 text-xs text-amber-900">
                        <span className="font-black uppercase text-[9px] block text-amber-500 mb-0.5">📅 Giờ vàng đăng bài đỉnh cao (Best Posting Time):</span>
                        <p className="font-bold">{post.bestPostingTime}</p>
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1">
                        <span className="text-gray-500 font-medium">Kêu gọi: <strong className="text-black">{post.callToAction}</strong></span>
                        <button 
                          onClick={() => {
                            const text = `${post.caption}\n\n${post.hashtags.join(' ')}`;
                            navigator.clipboard.writeText(text);
                            alert(`Đã copy nội dung bài đăng ${post.platform} thành công!`);
                          }}
                          className="bg-black hover:bg-neutral-800 text-white rounded-lg px-2.5 py-1.5 text-[10px] font-bold flex items-center gap-1 transition"
                        >
                          <Copy className="w-3 h-3" />
                          <span>Copy Bài</span>
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        )}


        {/* TAB 5: LƯU TRỮ THƯ VIỆN BẢN DUYỆT */}
        {activeTab === 'library' && (
          <div className="max-w-4xl mx-auto w-full px-8 py-10 flex-grow">
            
            <div className="text-center mb-10">
              <span className="text-[10px] bg-rose-50 text-rose-800 border border-rose-100 font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                Kho Lưu Trữ Sản Phẩm Đã Tạo
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-3">
                Thư viện Geminiclip
              </h1>
              <p className="text-sm text-gray-500 font-light max-w-md mx-auto">
                Xem lại kịch bản, lời thuyết minh AI và storyboard bạn đã lưu trữ trước đây. Dữ liệu được bảo tồn offline an toàn tại thiết bị.
              </p>
            </div>


            {/* Library clean list */}
            {library.length === 0 ? (
              <div className="text-center py-16 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                <FolderHeart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-800">Kho dữ liệu thư viện đang trống</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1 mb-6">Bạn chưa lưu kịch bản video nào. Hãy chuyển sang Tab 'AI Sáng tạo Video' dán link sản phẩm và ấn 'Lưu vào Thư viện' nhé!</p>
                
                <button
                  onClick={() => setActiveTab('create-video')}
                  className="bg-black text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:scale-102 transition"
                >
                  Bắt đầu Sáng tạo ngay
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                {library.map((item) => (
                  <div key={item.id} className="bg-white border border-gray-200 hover:border-black transition-all rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">
                    
                    <div className="p-5">
                      <div className="flex justify-between items-start gap-2 mb-3">
                        <span className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wide border ${
                          item.type === 'video' 
                            ? 'bg-rose-50 text-rose-700 border-rose-100' 
                            : item.type === 'storyboard' 
                            ? 'bg-amber-50 text-amber-700 border-amber-100'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-100'
                        }`}>
                          {item.type === 'video' ? '📽️ Video Blueprint' : item.type === 'storyboard' ? '🎬 Storyboard' : '📝 Script thô'}
                        </span>

                        <span className="text-[10px] text-gray-400 font-bold">{item.date}</span>
                      </div>

                      <h3 className="text-base font-extrabold text-neutral-900 leading-snug line-clamp-2 mb-2">
                        {item.title}
                      </h3>

                      <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-3">
                        {item.type === 'video' 
                          ? `Gồm ${item.data.storyboard?.length} phân cảnh thuyết minh lôi cuốn cho sản phẩm ${item.data.brand}.`
                          : item.type === 'storyboard'
                          ? `Kịch bản phân cảnh thô: ${item.data.marketingAnalysis}`
                          : `Lời bình toàn văn AI chuẩn bị: ${item.data.fullScript}`
                        }
                      </p>
                    </div>

                    {/* Bottom image thumbnail preview & action triggers */}
                    <div>
                      {item.type === 'video' && (
                        <div className="px-5 pb-1">
                          <div className="flex gap-2 items-center text-[11px] text-gray-400 bg-gray-50 p-2 rounded-xl mb-3">
                            <Clock className="w-3.5 h-3.5" />
                            <span>Thời lượng: {item.data.totalDuration || '30'} giây</span>
                            <span className="mx-1">•</span>
                            <Sliders className="w-3.5 h-3.5" />
                            <span>{item.data.storyboard?.length} Cảnh quay</span>
                          </div>
                        </div>
                      )}

                      <div className="bg-gray-50 p-4 border-t border-gray-150 flex items-center justify-between">
                        
                        <button 
                          onClick={() => {
                            if (window.confirm("Bạn có muốn xóa tài nguyên lưu trữ này khỏi thư viện?")) {
                              const updated = library.filter(l => l.id !== item.id);
                              saveLibraryToStorage(updated);
                            }
                          }}
                          className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all"
                          title="Xóa khỏi thư viện"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <button 
                          onClick={() => {
                            // Restore states back to workspace for editing
                            if (item.type === 'video') {
                              setVideoBlueprint(item.data);
                              setActiveTab('create-video');
                            } else if (item.type === 'storyboard') {
                              setStoryboardResult(item.data);
                              setVideoToStoryboardInput(item.data.sourceDesc);
                              setActiveTab('video-to-storyboard');
                            } else {
                              setScriptResult(item.data);
                              setScriptProductName(item.data.productName);
                              setScriptTone(item.data.tone);
                              setActiveTab('scriptwriter');
                            }
                          }}
                          className="bg-black hover:bg-neutral-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1 transition shadow-sm"
                        >
                          <span>Mở Trình Biên Tập</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        )}

      </main>

    </div>
  );
}
