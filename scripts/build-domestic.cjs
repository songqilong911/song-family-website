const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist-domestic");
const include = ["index.html", "styles.css", "app.js", ".nojekyll", "README.md"];
const assetSource = path.join(root, "assets");
const assetOutput = path.join(output, "assets");

function resetDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function copyFile(file) {
  const source = path.join(root, file);
  const target = path.join(output, file);
  if (fs.existsSync(source)) {
    fs.copyFileSync(source, target);
  }
}

function copyDir(source, target) {
  fs.mkdirSync(target, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);
    if (entry.isDirectory()) {
      copyDir(sourcePath, targetPath);
    } else {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}

resetDir(output);
include.forEach(copyFile);
copyDir(assetSource, assetOutput);

fs.writeFileSync(
  path.join(output, "DEPLOY_DOMESTIC.txt"),
  [
    "宋氏家族记忆馆 - 国内静态托管包",
    "",
    "把本目录中的全部文件上传到 Gitee Pages、腾讯云 COS 或阿里云 OSS 的网站根目录。",
    "默认首页设置为 index.html。",
    ""
  ].join("\n"),
  "utf8"
);

console.log(`国内静态托管包已生成: ${output}`);
