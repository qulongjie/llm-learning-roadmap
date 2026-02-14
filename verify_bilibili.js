
import https from 'https';
import fs from 'fs';

const videoIds = [
    { bv: 'BV1qW4y1a7fU', expected: 'Heima Python' },
    { bv: 'BV1PJ411m7Lz', expected: 'Dai Shixiong SQL' },
    { bv: 'BV1ys411472E', expected: '3B1B Linear Algebra' },
    { bv: 'BV1ot411y7mU', expected: 'Zhejiang Math' },
    { bv: 'BV1HM411377j', expected: 'GeekHour Git' },
    { bv: 'BV1MckEY5EYM', expected: 'Andrew Ng ML' },
    { bv: 'BV1J9StY5EFN', expected: 'Li Hongyi ML 2024 / GenAI' },
    { bv: 'BV1Tb411H7uC', expected: 'Scikit-learn CaiCai' },
    { bv: 'BV1L64y1m7Nh', expected: 'Li Mu PyTorch P1' },
    { bv: 'BV1hE411t7RN', expected: 'Little Mound PyTorch' },
    { bv: 'BV1pu411o7BE', expected: 'Li Mu Transformer Paper' },
    { bv: 'BV1AF411b7xQ', expected: 'Li Mu GPT Paper' },
    { bv: 'BV1gs4y1R7EJ', expected: 'Andrew Ng Prompt' },
    { bv: 'BV1cruvzyEDb', expected: 'LangChain/Agent Long Ge' },
    { bv: 'BV1rYjJzJERw', expected: 'LLaMA-Factory' },
    { bv: 'BV13fTrzzEmZ', expected: 'Fine-tuning/RLHF' },
    { bv: 'BV1rc411b7pd', expected: 'Llama Deploy Yangtuo' },
    { bv: 'BV1SL4y1s7LQ', expected: 'Li Mu CLIP' },
    { bv: 'BV1H4411t75x', expected: 'Li Mu Read Paper' }
];

async function verifyVideo(video) {
    return new Promise((resolve) => {
        const options = {
            hostname: 'api.bilibili.com',
            path: `/x/web-interface/view?bvid=${video.bv}`,
            method: 'GET',
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    if (json.code === 0 && json.data) {
                        resolve({
                            status: 'PASS',
                            bv: video.bv,
                            title: json.data.title,
                            cover: json.data.pic,
                            view: json.data.stat.view,
                            expected: video.expected
                        });
                    } else {
                        resolve({ status: 'FAIL', bv: video.bv, error: `Code ${json.code}`, expected: video.expected });
                    }
                } catch (e) {
                    resolve({ status: 'ERROR', bv: video.bv, error: 'Parse Error', expected: video.expected });
                }
            });
        });

        req.on('error', (e) => {
            resolve({ status: 'ERROR', bv: video.bv, error: e.message, expected: video.expected });
        });

        req.end();
    });
}

async function run() {
    const results = [];
    console.log(`Verifying ${videoIds.length} FIXED videos via API...`);

    for (let i = 0; i < videoIds.length; i += 5) {
        const chunk = videoIds.slice(i, i + 5);
        const chunkResults = await Promise.all(chunk.map(v => verifyVideo(v)));
        results.push(...chunkResults);
        process.stdout.write('.');
    }
    console.log('\nDone.');

    fs.writeFileSync('final_verification_report.json', JSON.stringify(results, null, 2), 'utf8');
}

run();
