
import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 提取 roadmap.js 中的所有视频链接 (最新修正版)
const allVideos = [
    { expectedTitle: "黑马程序员 Python", url: "https://www.bilibili.com/video/BV1qW4y1a7fU" },
    { expectedTitle: "戴师兄 SQL", url: "https://www.bilibili.com/video/BV1PJ411m7Lz" },
    { expectedTitle: "3Blue1Brown 线性代数", url: "https://www.bilibili.com/video/BV1ys411472E" },
    { expectedTitle: "概率论与数理统计", url: "https://www.bilibili.com/video/BV1ot411y7mU" },
    { expectedTitle: "GeekHour Git", url: "https://www.bilibili.com/video/BV1HM411377j" },
    { expectedTitle: "吴恩达机器学习2024", url: "https://www.bilibili.com/video/BV1MckEY5EYM" },
    { expectedTitle: "李宏毅机器学习2024", url: "https://www.bilibili.com/video/BV1J9StY5EFN" },
    { expectedTitle: "机器学习算法深度解析 (吴恩达)", url: "https://www.bilibili.com/video/BV1MckEY5EYM" },
    { expectedTitle: "动手学深度学习v2 (李沐)", url: "https://www.bilibili.com/video/BV1L64y1m7Nh" },
    { expectedTitle: "PyTorch 深度学习快速入门", url: "https://www.bilibili.com/video/BV1hE411t7RN" },
    { expectedTitle: "Transformer 论文精读", url: "https://www.bilibili.com/video/BV1pu411o7BE" },
    { expectedTitle: "GPT 系列论文串讲", url: "https://www.bilibili.com/video/BV1AF411b7xQ" },
    // { expectedTitle: "how to write paper", url: "https://www.bilibili.com/video/BV1XW4y4w7vc" }, // Removed
    { expectedTitle: "如何读论文 (李沐)", url: "https://www.bilibili.com/video/BV1H44y1t75x" }, // Fixed BV
    { expectedTitle: "ChatGPT 提示工程", url: "https://www.bilibili.com/video/BV1gs4y1R7EJ" },
    { expectedTitle: "LangChain 实战", url: "https://www.bilibili.com/video/BV1cruvzyEDb" },
    { expectedTitle: "RAG 实战", url: "https://www.bilibili.com/video/BV1cruvzyEDb?p=2" },
    { expectedTitle: "LLaMA-Factory 微调", url: "https://www.bilibili.com/video/BV1rYjJzJERw" },
    { expectedTitle: "大模型微调完整教程", url: "https://www.bilibili.com/video/BV13fTrzzEmZ" },
    { expectedTitle: "CLIP 论文精读", url: "https://www.bilibili.com/video/BV1SL4y1s7LQ" },
    { expectedTitle: "大模型对齐技术", url: "https://www.bilibili.com/video/BV13fTrzzEmZ" }
];

(async () => {
    console.log('🚀 Starting VISUAL verification of all ' + allVideos.length + ' videos...');

    const screenshotDir = path.join(__dirname, 'screenshots');
    if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir);
    }

    const browser = await puppeteer.launch({
        headless: false,
        defaultViewport: { width: 1280, height: 800 },
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--start-maximized']
    });

    const page = await browser.newPage();
    const report = [];

    for (const [index, video] of allVideos.entries()) {
        console.log(`\n[${index + 1}/${allVideos.length}] Checking: ${video.expectedTitle}`);
        console.log(`URL: ${video.url}`);

        try {
            await page.goto(video.url, { waitUntil: 'domcontentloaded', timeout: 30000 });

            // Screenshot
            const safeName = video.expectedTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase();
            const screenshotPath = `screenshots/${index}_${safeName}.png`;
            await page.screenshot({ path: path.join(__dirname, screenshotPath) });

            console.log(`   ✅ Screenshot saved: ${screenshotPath}`);
            report.push({ ...video, status: 'PASS', screenshot: screenshotPath });

            await new Promise(r => setTimeout(r, 1000));

        } catch (err) {
            console.error(`   ❌ ERROR: ${err.message}`);
            report.push({ ...video, status: 'ERROR', reason: err.message });
        }
    }

    await browser.close();
    console.log('Done.');

})();
