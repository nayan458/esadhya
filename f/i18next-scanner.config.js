const fs = require("fs");
const path = require("path");

const languages = [
  "en",
  "hi",
  "kn",
  "gu",
  "te",
  "ta",
  "pa",
  "or",
  "mr",
  "ml",
  "bn",
  "as",
]; // Add more as needed

// Ensure language folders and files exist
languages.forEach((lng) => {
  const dir = path.join(__dirname, `public/locales/${lng}`);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const file = path.join(dir, "translation.json");
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, "{}");
  }
});

module.exports = {
  input: ["src/**/*.{js,jsx}"], // scan JS and JSX files in src/
  output: "./",
  options: {
    debug: true,
    removeUnusedKeys: false,
    sort: true,
    func: {
      list: ["t"], // look for t("key")
      extensions: [".js", ".jsx"],
    },
    trans: {
      component: "Trans", // look for <Trans i18nKey="key" />
      extensions: [".js", ".jsx"],
    },
    lngs: languages,
    defaultLng: "en",
    defaultNs: "translation",
    defaultValue: (lng, ns, key) => key, // ✅ set default value as the key itself
    resource: {
      loadPath: "public/locales/{{lng}}/{{ns}}.json",
      savePath: "public/locales/{{lng}}/{{ns}}.json",
      jsonIndent: 2,
    },
  },
};
