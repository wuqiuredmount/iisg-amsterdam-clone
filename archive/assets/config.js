/* Archive configuration: where page images and manuscript downloads live. */
window.ARCHIVE_CONFIG = {
  owner: "wuqiuredmount",
  repo: "iisg-amsterdam-clone",
  scansBranch: "scans",
  /* Page images of the web reading edition (1200 px WebP). */
  scanBases: [
    "https://raw.githubusercontent.com/wuqiuredmount/iisg-amsterdam-clone/scans/",
    "https://cdn.jsdelivr.net/gh/wuqiuredmount/iisg-amsterdam-clone@scans/"
  ],
  /* Original JPEG scans, one zip per inventory item, attached to GitHub Releases. */
  releaseBase: "https://github.com/wuqiuredmount/iisg-amsterdam-clone/releases/download/"
};
