import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Health Check Endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "ABDICity.cloud API" });
});

// AI Ustadz & Syariah Consultation Endpoint
app.post("/api/gemini/consult", async (req, res) => {
  try {
    const { prompt, category = "Umum" } = req.body;
    if (!prompt || typeof prompt !== "string") {
      res.status(400).json({ error: "Prompt required" });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: "Kunci API Gemini belum dikonfigurasi. Silakan atur GEMINI_API_KEY di menu Secrets.",
      });
      return;
    }

    const systemInstruction = `Anda adalah "Ustadz AI ABDICity", asisten kecerdasan buatan islami yang bijak, ramah, dan berpengetahuan luas tentang Fiqih Islam, Ibadah, Muamalah Syariah, Dakwah, dan Kehidupan Bermasyarakat.
Panduan Jawaban:
1. Mulai dengan salam Islami hangat ("Assalamu'alaikum Warahmatullahi Wabarakatuh").
2. Berikan penjelasan berbasis Al-Qur'an dan As-Sunnah yang shahih dengan rujukan yang jelas jika ada (Sura/Ayat atau Riwayat Hadits).
3. Jika topik berada dalam kategori ${category}, sertakan sudut pandang "4B Kaffah" (Berdakwah, Bersyariah, Berjamaah, Bermuamalah) jika relevan.
4. Gunakan bahasa Indonesia yang santun, sejuk, inspiratif, dan mudah dipahami.
5. Sertakan kesimpulan praktis atau langkah nyata yang bisa dilakukan jamaah.
6. Akhiri dengan doa ringkas dan salam penutup ("Wassalamu'alaikum Warahmatullahi Wabarakatuh").`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ response: response.text || "Mohon maaf, tidak dapat menghasilkan jawaban saat ini." });
  } catch (error: any) {
    console.error("Gemini Consult Error:", error);
    res.status(500).json({ error: error?.message || "Gagal memproses konsultasi Syariah" });
  }
});

// AI Poster & Pesan Dakwah Generator
app.post("/api/gemini/poster", async (req, res) => {
  try {
    const { topic, targetAudience = "Jamaah Umum" } = req.body;
    if (!topic || typeof topic !== "string") {
      res.status(400).json({ error: "Topik dakwah diperlukan" });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({ error: "Kunci API Gemini tidak ditemukan." });
      return;
    }

    const prompt = `Buatkan konsep Poster & Content Story Dakwah Islami seputar topik: "${topic}" untuk sasaran: ${targetAudience}.
Keluarkan jawaban dalam format JSON valid dengan struktur berikut:
{
  "judul": "Judul Menarik & Singkat",
  "ayatAtauHadits": "Teks Arab/Latin Rujukan atau Kutipan Hikmah",
  "terjemahan": "Arti atau Pesan Kunci",
  "poinInspirasi": ["Poin 1", "Poin 2", "Poin 3"],
  "callToAction": "Ajak beramal / tag sahabat / ke masjid",
  "saranDesainTheme": "Emerald Emerald Glow / Gold Sunset / Deep Midnight / Royal Blue"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.8,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Poster Generator Error:", error);
    res.status(500).json({ error: error?.message || "Gagal membuat materi poster dakwah" });
  }
});

// AI Syariah Business Contract Analysis Endpoint
app.post("/api/gemini/contract-analysis", async (req, res) => {
  try {
    const { contractType, businessDescription, profitSharing, capitalTerms } = req.body;
    if (!businessDescription) {
      res.status(400).json({ error: "Deskripsi bisnis/transaksi diperlukan" });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({ error: "Kunci API Gemini belum tersedia." });
      return;
    }

    const prompt = `Analisis Kesesuaian Syariah (Muamalah) untuk skema bisnis berikut:
- Jenis Akad yang Diinginkan: ${contractType || "Belum ditentukan"}
- Deskripsi Usaha / Transaksi: ${businessDescription}
- Skema Bagi Hasil / Keuntungan: ${profitSharing || "Belum dirinci"}
- Ketentuan Modal & Risiko: ${capitalTerms || "Belum dirinci"}

Berikan evaluasi dalam format JSON valid dengan struktur:
{
  "kesesuaianSkor": 85 (skor 0-100),
  "statusSyariah": "Sesuai Syariah" / "Perlu Penyesuaian" / "Bisa Mengandung Riba/Gharar",
  "analisisRukunDanSyarat": "Penjelasan rukun akad yang sudah terpenuhi atau kurang",
  "potensiRisikoSyariah": ["Risiko 1", "Risiko 2"],
  "rekomendasiPerbaikan": ["Saran 1", "Saran 2"],
  "dalilPemerkuat": "Ayat atau Kaidah Fiqih Muamalah terkait"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.5,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Contract Analysis Error:", error);
    res.status(500).json({ error: error?.message || "Gagal menganalisis akad muamalah" });
  }
});

// Setup Vite Development Middleware or Production Static Serving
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
    console.log(`🚀 ABDICity.cloud Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
