// 產品頁 YouTube 影片的資料，給 VideoObject 結構化資料用。key 是 YouTube 影片代號（products.json 的 youtube）。
// 標題、上傳日期、長度都照 YouTube 頁面（2026-12-23 查）；換影片時要一起更新，缺資料建置會報錯。
export interface Video {
  /** YouTube 上的標題 */
  title: string;
  description: string;
  /** 上傳日期，ISO 8601，含時區 */
  uploadDate: string;
  /** 長度（秒） */
  seconds: number;
}

export const videos: Record<string, Video> = {
  vszcsQtg_1M: {
    title: '飛樂牌自動洗地機CB201D HONDA 汽車服務維修站清洗示範',
    description: '飛樂 CB201D 自動洗地機在 HONDA 汽車服務維修站的清洗示範。',
    uploadDate: '2015-06-10T23:45:18-07:00',
    seconds: 135,
  },
  OfzemrDf4_k: {
    title: '飛樂牌駕駛式洗地機DB33 東陽台南廠清洗示範',
    description: '飛樂 DB33 駕駛式洗地機在東陽台南廠的清洗示範。',
    uploadDate: '2015-06-02T01:17:20-07:00',
    seconds: 46,
  },
  CKV9hmLcIo8: {
    title: '飛樂牌 真空掃地機36B於中鋼高雄廠倉庫實測',
    description: '飛樂 36B 掃地機在中鋼高雄廠倉庫的實測影片。',
    uploadDate: '2013-07-25T19:18:09-07:00',
    seconds: 41,
  },
  FLpQNQBZl8c: {
    title: '飛樂牌 真空掃地機36G 工廠清掃情形',
    description: '飛樂 36G 掃地機在工廠清掃的實際情形。',
    uploadDate: '2014-12-18T19:29:00-08:00',
    seconds: 104,
  },
  d4z9lAxRzSI: {
    title: '飛樂牌駕駛式掃地機D36B金豐工廠清掃示範',
    description: '飛樂 D36B 駕駛式掃地機在金豐工廠的清掃示範。',
    uploadDate: '2014-06-05T20:22:36-07:00',
    seconds: 70,
  },
  mwNoQ0n9XHA: {
    title: '飛樂牌 真空駕駛式掃地機D-48B 於高雄三樸貨櫃行 清掃示範',
    description: '飛樂 D-48B 駕駛式掃地機在高雄三樸貨櫃行的清掃示範。',
    uploadDate: '2015-09-20T22:59:22-07:00',
    seconds: 69,
  },
  ODuTtM7Xpfk: {
    title: 'S100N 綜合展示',
    description: 'S100-N 商用清潔機器人的綜合展示影片。',
    uploadDate: '2026-01-25T19:40:37-08:00',
    seconds: 22,
  },
  jAkYK9e4jxQ: {
    title: 'MIX1 綜合展示',
    description: 'MIX1 商用清潔機器人的綜合展示影片。',
    uploadDate: '2026-01-25T19:35:43-08:00',
    seconds: 25,
  },
  l3d3Fs8Fme0: {
    title: 'SC50 綜合展示',
    description: 'SC50 商用清潔機器人的綜合展示影片。',
    uploadDate: '2026-01-27T18:35:10-08:00',
    seconds: 24,
  },
  '3qk0VJaiFwc': {
    title: 'SC80 綜合展示',
    description: 'SC80 商用清潔機器人的綜合展示影片。',
    uploadDate: '2026-01-27T18:35:25-08:00',
    seconds: 17,
  },
};

export const videoLd = (id: string) => {
  const v = videos[id];
  if (!v) throw new Error(`src/data/videos.ts 缺少影片資料：${id}`);
  const min = Math.floor(v.seconds / 60);
  const sec = v.seconds % 60;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.description,
    thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    uploadDate: v.uploadDate,
    duration: `PT${min ? `${min}M` : ''}${sec ? `${sec}S` : ''}`,
    embedUrl: `https://www.youtube.com/embed/${id}`,
  };
};
