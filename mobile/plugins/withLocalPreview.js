const fs = require("node:fs");
const path = require("node:path");
const {
  withDangerousMod,
  withMainApplication,
} = require("expo/config-plugins");

module.exports = function withLocalPreview(config) {
  const applicationId = config.android?.package || "com.jwpersonal.mobile";
  const modulePackage = applicationId + ".preview";
  config = withMainApplication(config, (mod) => {
    let source = mod.modResults.contents;
    if (!source.includes("import " + modulePackage + ".JWPreviewPackage")) {
      const kotlin = mod.modResults.language === "kt";
      source = source.replace(
        /(package [^\n]+\n)/,
        "$1\nimport " +
          modulePackage +
          ".JWPreviewPackage" +
          (kotlin ? "" : ";") +
          "\n",
      );
      if (kotlin) {
        if (!source.includes("PackageList(this).packages.apply {"))
          throw new Error("Formato de MainApplication Kotlin não reconhecido.");
        source = source.replace(
          "PackageList(this).packages.apply {",
          "PackageList(this).packages.apply {\n              add(JWPreviewPackage())",
        );
      } else {
        if (!source.includes("new PackageList(this).getPackages();"))
          throw new Error("Formato de MainApplication Java não reconhecido.");
        source = source.replace(
          "new PackageList(this).getPackages();",
          "new PackageList(this).getPackages();\n      packages.add(new JWPreviewPackage());",
        );
      }
    }
    mod.modResults.contents = source;
    return mod;
  });
  return withDangerousMod(config, [
    "android",
    async (mod) => {
      const target = path.join(
        mod.modRequest.platformProjectRoot,
        "app/src/main/java",
        ...modulePackage.split("."),
      );
      fs.mkdirSync(target, { recursive: true });
      for (const file of ["JWPreviewModule.java", "JWPreviewPackage.java"]) {
        const source = fs
          .readFileSync(path.join(__dirname, file), "utf8")
          .replaceAll("__PACKAGE__", modulePackage);
        fs.writeFileSync(path.join(target, file), source);
      }
      return mod;
    },
  ]);
};
