// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = ""; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "b83sR528iPE", mp4: "", duration: "14:23", sections: [15, 99.5, 207, 360.5, 455.5, 541.5, 659, 755.5], noVoice: "", short: "" },
  u02: { youtube: "PiIXYZQzCJI", mp4: "", duration: "14:44", sections: [15, 100.5, 197.5, 308.5, 397, 474.5, 589.5, 695], noVoice: "", short: "" },
  u03: { youtube: "OJS_bnhMowI", mp4: "", duration: "14:38", sections: [15, 87, 202, 291, 424.5, 515.5, 614, 735.5], noVoice: "", short: "" },
  u04: { youtube: "Qjp3nttbERQ", mp4: "", duration: "14:40", sections: [15, 98.5, 230.5, 343, 432.5, 542.5, 640.5, 755.5], noVoice: "", short: "" },
  u05: { youtube: "JmyCpxNSKPE", mp4: "", duration: "14:57", sections: [15, 123.5, 262.5, 333, 452, 547, 658.5, 775], noVoice: "", short: "" },
  u06: { youtube: "fQ2UsyAX8A4", mp4: "", duration: "14:50", sections: [15, 113, 215, 306, 416.5, 507, 614, 708.5], noVoice: "", short: "" },
  u07: { youtube: "Pt1qAOfxBsI", mp4: "", duration: "14:12", sections: [15, 88, 158, 242.5, 367, 509, 604.5, 730.5], noVoice: "", short: "" },
  u08: { youtube: "OzKLrVlr22s", mp4: "", duration: "14:43", sections: [15, 81, 162, 284, 401.5, 503, 608, 716], noVoice: "", short: "" },
  u09: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u10: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u11: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" },
  u12: { youtube: "", mp4: "", duration: "", sections: null, noVoice: "", short: "" }
};
