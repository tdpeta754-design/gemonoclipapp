import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent set for AI Studio build telemetry
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("⚠️ Warning: GEMINI_API_KEY environment variable is not set. Using simulator mode.");
}

// 1. API: Analyze Product Link or Picture and Create E-commerce Video Blueprint
app.post("/api/analyze-link", async (req, res) => {
  const { url, options, isImageMode, mockImageName } = req.body;
  const narratorTone = options?.tone || "Hào hứng, cuốn hút";
  const duration = options?.duration || "30s";

  const productHint = url || "Sản phẩm xu hướng thương mại điện tử";

  if (!ai) {
    // Elegant simulation if API Key is not set or ready
    return res.json(getSimulatedProductBlueprint(productHint, isImageMode, mockImageName, narratorTone, duration));
  }

  try {
    const prompt = `Bạn là một chuyên gia thương mại điện tử xu hướng (Tiktok Shop, Amazon Affiliate). Hãy phân tích đường dẫn/mô tả sản phẩm dưới đây và tạo ra một kịch bản phân cảnh (Storyboard kịch bản) và kế hoạch video bán hàng cực hot:
Sản phẩm: "${productHint}"
Chế độ nhập: ${isImageMode ? "Tải lên hình ảnh sản phẩm" : "Đường dẫn liên kết trực tiếp"}
Tone giọng kịch bản: ${narratorTone}
Thời lượng mục tiêu: ${duration}

Hãy tạo ra một kịch bản chất lượng, câu từ thu hút (tiếng Việt), có phân cảnh quay chân thực.
Storyboard nên chứa khoảng ${duration === "30s" ? "4" : "7"} phân cảnh. Mỗi phân cảnh có thời gian cụ thể (durationSec), mô tả trực quan (visualDescription), câu thoại thuyết minh (voiceoverTextVN), và gợi ý từ khóa vẽ ảnh (imagePrompt - viết bằng tiếng Anh chi tiết để tạo hình ảnh minh họa cho phân cảnh này).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Tên thương mại đầy đủ thu hút của sản phẩm" },
            brand: { type: Type.STRING, description: "Thương hiệu sản phẩm hoặc Nhãn hàng" },
            price: { type: Type.STRING, description: "Giá ước tính hoặc phân khúc giá bán lẻ" },
            description: { type: Type.STRING, description: "Mô tả sản phẩm chuẩn SEO e-commerce" },
            targetAudience: { type: Type.STRING, description: "Nhóm khách hàng mục tiêu lý tưởng" },
            marketingAngle: { type: Type.STRING, description: "Góc độ tiếp thị cốt lõi (Giải quyết nỗi đau, hài hước, review khách quan...)" },
            keyUSPs: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 điểm bán hàng độc nhất (Unique Selling Points) cực kỳ đắt giá"
            },
            viralHooks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 câu hook tiêu đề dán chữ giật gân mở đầu video thu hút sự chú ý trong 3 giây đầu"
            },
            storyboard: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sceneNumber: { type: Type.INTEGER },
                  visualDescription: { type: Type.STRING, description: "Mô tả hành động trực quan chi tiết trong khung cảnh quay" },
                  imagePrompt: { type: Type.STRING, description: "Detailed English photo prompt to generate a preview thumbnail for this scene" },
                  voiceoverTextVN: { type: Type.STRING, description: "Lời thoại thuyết minh rõ ràng bằng tiếng Việt thích hợp cho voiceover" },
                  durationSec: { type: Type.INTEGER, description: "Thời lượng phân cảnh tính bằng giây" },
                  bgmNotes: { type: Type.STRING, description: "Gợi ý âm thanh hiệu ứng (sound effect, nhạc sành điệu...)" },
                  captionText: { type: Type.STRING, description: "Chữ phụ đề xuất hiện trên màn hình lúc đó" }
                },
                required: ["sceneNumber", "visualDescription", "imagePrompt", "voiceoverTextVN", "durationSec", "bgmNotes", "captionText"]
              }
            },
            voiceActorLanguage: { type: Type.STRING },
            totalDuration: { type: Type.INTEGER }
          },
          required: ["title", "brand", "price", "description", "targetAudience", "marketingAngle", "keyUSPs", "viralHooks", "storyboard", "totalDuration"]
        }
      }
    });

    const resultText = response.text;
    if (resultText) {
      const data = JSON.parse(resultText);
      return res.json(data);
    } else {
      throw new Error("Empty response from Gemini API");
    }
  } catch (error: any) {
    console.error("Gemini API Error in analyze-link:", error);
    // Graceful fallback to rich simulation on any active API issues
    return res.json(getSimulatedProductBlueprint(productHint, isImageMode, mockImageName, narratorTone, duration));
  }
});

// 2. API: Convert Video description to Storyboard
app.post("/api/video-to-storyboard", async (req, res) => {
  const { videoDesc, format } = req.body;

  if (!ai) {
    return res.json(getSimulatedVideoToStoryboard(videoDesc));
  }

  try {
    const prompt = `Hãy chuyển đổi nội dung mô tả video hoặc ý tưởng thô sau đây thành một Kịch bản phân cảnh Storyboard chi tiết:
Ý tưởng video thô: "${videoDesc}"
Yêu cầu kịch bản chuẩn hóa dạng phân cảnh: tiêu đề video đột phá thu hút, đánh giá tính thương mại, và danh sách phân cảnh hành động chi tiết.
Lời thoại bằng tiếng Việt, từ khóa vẽ tranh (imagePrompt) bằng tiếng Anh chi tiết.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sourceDesc: { type: Type.STRING },
            originalScenesCount: { type: Type.INTEGER },
            videoHeadline: { type: Type.STRING, description: "Mở đầu/Tiêu đề kịch bản" },
            marketingAnalysis: { type: Type.STRING, description: "Phân tích giá trị giải pháp tiếp thị" },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sceneNumber: { type: Type.INTEGER },
                  visualDescription: { type: Type.STRING },
                  imagePrompt: { type: Type.STRING, description: "Detailed English photo prompt for creating image frames of this scene" },
                  voiceoverTextVN: { type: Type.STRING },
                  durationSec: { type: Type.INTEGER },
                  bgmNotes: { type: Type.STRING },
                  captionText: { type: Type.STRING }
                },
                required: ["sceneNumber", "visualDescription", "imagePrompt", "voiceoverTextVN", "durationSec", "bgmNotes", "captionText"]
              }
            }
          },
          required: ["sourceDesc", "originalScenesCount", "videoHeadline", "marketingAnalysis", "scenes"]
        }
      }
    });

    const resultText = response.text;
    if (resultText) {
      return res.json(JSON.parse(resultText));
    } else {
      throw new Error("Empty response from Gemini API");
    }
  } catch (error) {
    console.error("Gemini API Error in video-to-storyboard:", error);
    return res.json(getSimulatedVideoToStoryboard(videoDesc));
  }
});

// 3. API: AI Scriptwriter
app.post("/api/scriptwriter", async (req, res) => {
  const { productName, tone, duration, keywords } = req.body;

  if (!ai) {
    return res.json(getSimulatedScriptwriter(productName, tone, duration, keywords));
  }

  try {
    const prompt = `Viết một kịch bản bán lẻ xu hướng TikTok, nhắm tới việc bùng nổ đơn hàng cho sản phẩm: "${productName}".
Tone giọng: "${tone}"
Thời lượng: "${duration}"
Từ khóa bắt buộc đưa vào: "${keywords || "không giới hạn"}"

Đầu ra phải là cấu trúc JSON mô tả: sản phẩm, tone giọng mục tiêu, danh sách các câu Hooks câu khách trong 3 giây đầu, kịch bản toàn văn (fullScript) để đọc liền mạch, và danh sách phân cảnh diễn hoạt kèm text thuyết minh cụ thể.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productName: { type: Type.STRING },
            tone: { type: Type.STRING },
            targetDuration: { type: Type.STRING },
            hooks: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 câu dán tiêu đề tạo tò mò cao độ" },
            fullScript: { type: Type.STRING, description: "Toàn văn kịch bản thuyết minh liền mạch" },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  number: { type: Type.INTEGER },
                  visual: { type: Type.STRING, description: "Mô tả góc máy quay hành động" },
                  voiceover: { type: Type.STRING, description: "Lời đọc thuyết minh chi tiết cho phân cảnh" },
                  caption: { type: Type.STRING, description: "Chữ chạy phụ đề" },
                  duration: { type: Type.INTEGER }
                },
                required: ["number", "visual", "voiceover", "caption", "duration"]
              }
            }
          },
          required: ["productName", "tone", "targetDuration", "hooks", "fullScript", "scenes"]
        }
      }
    });

    const resultText = response.text;
    if (resultText) {
      return res.json(JSON.parse(resultText));
    } else {
      throw new Error("Empty response from prompt");
    }
  } catch (error) {
    console.error("Gemini API Error in scriptwriter:", error);
    return res.json(getSimulatedScriptwriter(productName, tone, duration, keywords));
  }
});

// 4. API: MXH Social Publishing Planner
app.post("/api/mxh-post", async (req, res) => {
  const { title, description, keywords } = req.body;

  if (!ai) {
    return res.json(getSimulatedSocialPosts(title || "Sản Phẩm Độc Đáo", keywords));
  }

  try {
    const prompt = `Viết bài viết mô tả đăng bài mạng xã hội (Social Media Captions) tối ưu hóa chuyển đổi và viral cho kịch bản video bán hàng:
Tiêu đề sản phẩm: "${title}"
Mô tả tóm tắt: "${description}"
Hãy viết captipon thích hợp riêng cho 3 nền tảng: TikTok, Instagram Reels, Facebook Reels kèm bộ Hashtags cực hot, nút Kêu gọi hành động (CTA), và đề xuất giờ vàng đăng bài thu hút lượt thả tim tối đa.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              platform: { type: Type.STRING, description: 'TikTok, Instagram hoặc Facebook' },
              caption: { type: Type.STRING, description: 'Lời chú thích bài viết siêu lôi cuốn, có chứa biểu tượng cảm xúc phù hợp' },
              hashtags: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'Bộ thẻ hashtags xu hướng bán hàng thịnh hành' },
              bestPostingTime: { type: Type.STRING, description: 'Gợi ý khung giờ đăng bài tối ưu' },
              callToAction: { type: Type.STRING, description: 'Câu kêu gọi hành động chuyển đổi click mua hàng' }
            },
            required: ["platform", "caption", "hashtags", "bestPostingTime", "callToAction"]
          }
        }
      }
    });

    const resultText = response.text;
    if (resultText) {
      return res.json(JSON.parse(resultText));
    } else {
      throw new Error("Empty response");
    }
  } catch (error) {
    console.error("Gemini API Error in mxh-post:", error);
    return res.json(getSimulatedSocialPosts(title || "Sản Phẩm Độc Đáo", keywords));
  }
});

// --- Fallback high-quality local simulators for reliable responses (with realistic retail data) ---

function getSimulatedProductBlueprint(productHint: string, isImageMode: boolean, mockImageName?: string, tone = "Hào hứng", duration = "30s"): any {
  let matchedProduct = "Bộ sạc pin dự phòng không dây MagSafe";
  let matchedBrand = "VoltCharge";
  if (productHint.toLowerCase().includes("headphone") || productHint.toLowerCase().includes("tai nghe")) {
    matchedProduct = "Tai nghe chống ồn chủ động không dây Dynamic Pro";
    matchedBrand = "AuraVoice";
  } else if (productHint.toLowerCase().includes("shaker") || productHint.toLowerCase().includes("bình xu")) {
    matchedProduct = "Bình lắc protein tự động Cyclone";
    matchedBrand = "ShakeFit";
  } else if (productHint.toLowerCase().includes("dashcam") || productHint.toLowerCase().includes("camera hành trình")) {
    matchedProduct = "Camera hành trình kép Eagle-Eye OLED Ultra";
    matchedBrand = "GuardDrive";
  } else if (productHint.toLowerCase().includes("mucin") || productHint.toLowerCase().includes("snail") || productHint.toLowerCase().includes("mỹ phẩm")) {
    matchedProduct = "Tinh chất dưỡng ẩm phục hồi ốc sên lấp lánh";
    matchedBrand = "SnailCosmetics";
  } else if (productHint.length > 10 && !productHint.startsWith("http")) {
    matchedProduct = productHint;
  }

  const is30s = duration === "30s";
  
  return {
    title: matchedProduct,
    brand: matchedBrand,
    price: "499,000 VND - 850,000 VND",
    description: "Sản phẩm chiến lược đột phá trong giỏ hàng thương mại điện tử xu hướng. Tích hợp công nghệ cảm biến thông minh hàng đầu giúp thay đổi thói quen sử dụng hàng ngày cực kỳ tiện lợi.",
    targetAudience: "Nhóm người trẻ hiện đại năng động, nhân viên văn phòng, học sinh sinh viên am hiểu công nghệ",
    marketingAngle: "Giải quyết nỗi sợ rườm rà bất tiện hàng ngày thành sự tinh tế, tiết kiệm thời gian",
    keyUSPs: [
      "Thiết kế tối giản đẳng cấp, chất liệu bền bỉ sang trọng",
      "Hiệu quả tăng ngay lập tức sau 1 lần ứng dụng sử dụng đầu tiên",
      "Được khuyên dùng bởi hơn 200 chuyên gia và KOL đầu ngành trên toàn cầu"
    ],
    viralHooks: [
      "Dừng lại 3 giây! Nếu bạn vẫn còn đang sạc pin bằng dây nhợ lòng thòng thế này...",
      "Sự thật về chiếc thiết bị đang làm mưa làm gió trên TikTok mà ai cũng lùng sục!",
      "Đây là lý do sản phẩm này cháy hàng liên tục trong 48 giờ vừa qua..."
    ],
    storyboard: [
      {
        sceneNumber: 1,
        visualDescription: "Cảnh mở đầu cận cảnh bàn tay đang rối rắm gỡ một mớ dây sạc luộm thuộm đứt gãy, nét mặt thất vọng, dán chữ lớn giật gân có hiệu ứng rung.",
        imagePrompt: "Close up portrait of a frustrated young person untangling messy charging cables, dark moody lighting, cinematic, photorealistic, 4k resolution",
        voiceoverTextVN: "Bạn vẫn đang chịu đựng mớ cáp hỗn độn và chậm chạp này ư? Hãy vứt nó đi ngay!",
        durationSec: 5,
        bgmNotes: "Nhạc nền dồn dập, tiếng vỡ đĩa sfx 'scratch effect'",
        captionText: "VẪN CHỊU ĐỰNG SỰ RẮC RỐI NÀY Ư?!"
      },
      {
        sceneNumber: 2,
        visualDescription: "Ánh sáng bừng sáng, thiết bị sang trọng gọn gàng lướt nhẹ đặt vào mặt sau điện thoại, sạc sáng bừng, hiển thị dung lượng số độc đáo.",
        imagePrompt: "Sleek and premium wireless pocket charger magnetically attaching to the back of a luxury smartphone, glowing modern green battery icon, studio background, soft warm lighting, cinematic 4k",
        voiceoverTextVN: "Cuộc sống thông minh là phải như thế này: Chỉ một chạm nhẹ nhàng, tự động hít chặt, sạc siêu tốc!",
        durationSec: 8,
        bgmNotes: "Nhạc chuyển nhịp vui vẻ hiện đại sành điệu, sfx 'Whoosh' lôi cuốn",
        captionText: "CHỈ MỘT CHẠM - SẠC SIÊU TỐC"
      },
      {
        sceneNumber: 3,
        visualDescription: "Người dùng cười rạng rỡ đút cả bộ sạc vào túi quần jeans rất vừa vặn, không một chút cồng kềnh, bước đi đầy tự tin trên phố.",
        imagePrompt: "A happy dynamic young man confidently putting a slim pocket device into his jeans pocket and walking down a modern clean street, sunny day, golden hour, 4k render",
        voiceoverTextVN: "Mỏng nhẹ đỉnh chóp, đút gọn túi jeans mang đi muôn nơi mà không sợ lo vướng víu.",
        durationSec: 7,
        bgmNotes: "Nhịp điệu EDM lôi cuốn thôi thúc người mua",
        captionText: "SIÊU MỎNG GỌN - ĐÚT VỪA TÚI ĐI MUÔN NƠI"
      },
      {
        sceneNumber: 4,
        visualDescription: "Cảnh quay cận cảnh hộp quà sang trọng đập hộp, tặng kèm dây sạc bọc dù chất lượng và tem bảo hành 12 tháng rõ nét.",
        imagePrompt: "Elegant premium retail product box being unboxed, beautifully arranged contents including charging pad, gold warranty card, minimalistic design, photorealistic high contrast",
        voiceoverTextVN: "Nhận hàng chuẩn chính hãng, bốc hộp sang xịn mịn, bảo hành vàng lỗi 1 đổi 1 tận tâm.",
        durationSec: 5,
        bgmNotes: "Nhạc nền phấn khích đỉnh điểm",
        captionText: "MỞ HỘP CỰC SANG - BẢO HÀNH CHÍNH HÃNG"
      },
      {
        sceneNumber: 5,
        visualDescription: "Hiện nút bấm Giỏ hàng màu vàng nhấp nháy liên tục, ngón tay chỉ thẳng xuống nút Góc trái màn hình kèm theo kêu gọi dứt khoát.",
        imagePrompt: "A minimal background with a glowing neon button styled as 'Buy Now' with a pulsing arrow point down, modern design elements, clean aesthetic",
        voiceoverTextVN: "Đặc biệt ưu đãi giảm giá 35% duy nhất trong hôm nay. Ấn vào giỏ hàng góc trái lái đơn ngay kẻo lỡ!",
        durationSec: 5,
        bgmNotes: "Sfx chuông reo 'ding ding', nhạc kết thúc êm dịu cuốn hút",
        captionText: "👉 CHỐM ĐƠN TRONG GIỎ HÀNG GÓC TRÁI!"
      }
    ].slice(0, is30s ? 4 : 5),
    voiceActorLanguage: "Vietnamese (Giọng đọc miền Nam ấm áp lôi cuốn)",
    totalDuration: is30s ? 25 : 32
  };
}

function getSimulatedVideoToStoryboard(videoDesc: string): any {
  return {
    sourceDesc: videoDesc,
    originalScenesCount: 4,
    videoHeadline: "BẬT MÍ BÍ QUYẾT BÁN HÀNG NGHÌN ĐƠN MỖI NGÀY",
    marketingAnalysis: "Ý tưởng video tập trung cao vào lối giải quyết vấn đề thực chiến của người dùng, tạo hiệu ứng chuyển đổi mua sắm tức thì bằng hình ảnh trước/sau rõ rệt.",
    scenes: [
      {
        sceneNumber: 1,
        visualDescription: "Mở đầu video cận cảnh gương mặt lo âu, làn da sạm mệt mỏi của một cô gái trẻ phải ngồi làm việc liên tục 8 tiếng trước màn hình máy tính.",
        imagePrompt: "Stressed tired young woman sitting in front of a glowing computer screen late night, closeup, dim warm room lighting, photorealistic, cinematic",
        voiceoverTextVN: "Làm văn phòng quần quật, da ngày càng sạm đen, mọc mụn rôm rả vì bức xạ máy tính?",
        durationSec: 6,
        bgmNotes: "BGM trầm ấm hơi buồn bã",
        captionText: "DA XUỐNG CẤP VÌ ÁP LỰC CÔNG VIỆC?"
      },
      {
        sceneNumber: 2,
        visualDescription: "Cô gái mỉm cười nhẹ nhõm mở lọ serum xịt nhẹ nhàng lên mặt, các hạt sương li ti lấp lánh tươi mát phủ nhẹ phủ lên lớp biểu bì da.",
        imagePrompt: "A happy beautiful Asian girl closing eyes while mist spraying a luxurious facial toner, shining water droplets in the air, fresh clean bathroom setup, masterpiece 4k",
        voiceoverTextVN: "Giải pháp phục hồi siêu tốc: Một lần xịt sương, bổ sung hàng triệu phân tử collagen khóa ẩm lập tức!",
        durationSec: 8,
        bgmNotes: "BGM bừng sáng vui tươi mát lành",
        captionText: "XỊT PHỤC HỒI COLLAGEN CHỈ 3 GIÂY"
      },
      {
        sceneNumber: 3,
        visualDescription: "Máy quay lia cận cảnh làn da căng mọng nước, hồng hào lấp lánh cực sảng khoái tràn đầy năng lượng thanh xuân.",
        imagePrompt: "Macro close up of perfect porcelain glowing skin, youthful appearance, water glow look, professional skincare advertisement style",
        voiceoverTextVN: "Chỉ sau 7 ngày kiên trì sử dụng, da căng mướt thủy tinh, sáng rạng ngời như vừa đi spa năm sao.",
        durationSec: 8,
        bgmNotes: "Nhạc sành điệu cuốn hút dồn dập",
        captionText: "DA CĂNG MƯỚT ĐẸP CHUẨN SPA"
      },
      {
        sceneNumber: 4,
        visualDescription: "Cảnh tay cầm điện thoại nhấn đặt đơn hàng ngay khi thấy thông tin quà tặng 1 tặng 1 siêu khủng xuất hiện.",
        imagePrompt: "Hand tapping smartphone screen showing shopping checkout button, buy now glow, bright modern flat layout, cinematic",
        voiceoverTextVN: "Không mua ngay hôm nay thì tiếc hùi hụi! Nhấp vào giỏ hàng bên dưới nhận ngay mã giảm giá mua một tặng một siêu sốc cực hạn nhé!",
        durationSec: 6,
        bgmNotes: "SFX chim hót hoặc tiếng gõ đinh nhẹ, vui mừng tột cùng",
        captionText: "MUA 1 TẶNG 1 TRONG GIỎ HÀNG NGAY! 👇"
      }
    ]
  };
}

function getSimulatedScriptwriter(productName: string, tone: string, duration: string, keywords: string): any {
  return {
    productName: productName,
    tone: tone,
    targetDuration: duration,
    hooks: [
      `Sự thật gây ngỡ ngàng về ${productName} mà người bán không bao giờ muốn bạn được biết!`,
      `Nếu chưa sở hữu ${productName} trong phòng ngủ, bạn đang lãng phí cuộc sống cực kỳ lớn!`,
      `Tại sao chiếc máy nhỏ bé này lại đạt top 1 bán chạy nhất trên toàn mạng xã hội tuần qua?`
    ],
    fullScript: `Đầu tiên cú lật cực mạnh: Cuộc sống hiện đại bận rộn khiến bạn kiệt sức? Đây là chìa khóa giải quyết tất cả. Với ${productName}, tất cả tiện nghi được thu nhỏ lại trong tầm tay. Cho dù bạn ở văn phòng hay đang di chuyển dã ngoại, máy tự động thực thi cực mướt nhờ hệ thống pin trâu gấp 3 lần sạc thường, tích hợp cảm biển tự ngắt thông minh. Chắc chắn đây là người bạn đồng hành số một không thể thiếu. Nhanh tay click mua hàng ngay lúc này để nhận chế độ ưu đãi miễn phí giao hàng toàn quốc hôm nay nhé!`,
    scenes: [
      {
        number: 1,
        visual: "Cảnh giật gân mở màn đốn tim người xem, dán phụ đề gầm rú hỏi xoáy đáp xoay về sự bế tắc của lối sống luộm thuộm cũ.",
        voiceover: `Đã bao giờ bạn tự hỏi tại sao người khác thong dong sang chảnh còn mình thì chật vật chưa? Vì bạn chưa biết đến món đồ này!`,
        caption: "BÍ MẬT CỦA SỰ TIỆN LỢI NẰM Ở ĐÂY!",
        duration: 5
      },
      {
        number: 2,
        visual: "Cảnh mô tả cận sản phẩm bật công tắc chạy êm ru, sáng sủa và phát sáng cực sướng mắt.",
        voiceover: `Chính là ${productName}! Thiết kế kim loại nguyên khối, vận hành êm ái đột phá, không gây tạp âm ảnh hưởng kể cả ban đêm.`,
        caption: "SANG TRỌNG - HOẠT ĐỘNG ÊM ÁI",
        duration: 8
      },
      {
        number: 3,
        visual: "Mô tả một người hạnh phúc cầm sản phẩm lướt ra ngoài sân vườn tụ tập bạn bè khoe món đồ này.",
        voiceover: `Tha hồ mang đi dã ngoại, du lịch với lượng pin dồi dào sạc một lần dùng cả tuần dài rực rỡ, tích hợp từ khóa ${keywords || 'đỉnh cao'} cực chất.`,
        caption: "MANG THEO TIỆN LỢI BẤT CỨ ĐÂU",
        duration: 7
      },
      {
        number: 4,
        visual: "Ngón tay hào hứng nhấp đặt hàng trực diện màn hình sắm sửa mã voucher đặc biệt sập sàn sầm uất.",
        voiceover: `Không mua bây giờ thì bao giờ mua! Cơ hội ngàn năm có một giảm nửa giá ưu đãi miễn ship. Săn ngay phía dưới nhé!`,
        caption: "SĂN NGAY DEAL NGON GIỎ HÀNG GÓC TRÁI! 🛒",
        duration: 6
      }
    ]
  };
}

function getSimulatedSocialPosts(title: string, keywords: string): any {
  return [
    {
      platform: "TikTok",
      caption: `🔥 CẢNH BÁO CHÁY HÀNG CỰC MẠNH! Đây là lý do vì sao chiếc em máy thương hiệu ${title} liên tục On Trending và lọt TOP 1 tìm kiếm cả tuần qua. Quá nhiều ưu điểm vượt trội chỉ trong một sản phẩm nhỏ gọn! Ai chậm tay là hụt đợt xả kho cực sốc này đó nha cả nhà ơi! 🥰`,
      hashtags: ["#trendingsanpham", "#tiktokshopvietnam", "#giadungthongminh", "#reviewunbiased", `#${title.replace(/\s+/g, '').toLowerCase()}`],
      bestPostingTime: "11:30 - 13:00 HOẶC 19:30 - 21:00 (Khung Giờ Vàng TikTok Shop)",
      callToAction: "👉 Click Ngay Vào Link Giỏ Hàng Góc Trái Để Săn Voucher Độc Quyền Giảm 40%!"
    },
    {
      platform: "Instagram",
      caption: `✨ Minimalism & Aesthetics ✨ Trải nghiệm phong cách sống tiện nghi, sang trọng đỉnh cao cùng siêu phẩm ${title}. Từng đường nét tinh xảo, phối màu sang chảnh tạo điểm nhấn hoàn hảo cho góc làm việc công nghệ của bạn. Phù hợp cho những ai yêu cái đẹp và sự tiện dụng đỉnh chóp.`,
      hashtags: ["#minimalismlifestyle", "#aestheticproducts", "#gadgetgram", "#luxurytech", "#shoppingtime"],
      bestPostingTime: "12:00 TRƯA HOẶC 18:00 CHIỀU",
      callToAction: "👉 Ghé thăm Link Ở Bio để đặt mua chính hãng và nhận Free Ship Extra ngay hôm nay!"
    }
  ];
}


// --- Assemble Vite configuration and production express server setup ---

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server fully booted on port ${PORT}`);
  });
}

startServer();
