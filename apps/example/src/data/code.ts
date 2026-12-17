export type CodeFile = {
  name: string;
  language: string;
  code: string;
};

export const codeFiles: CodeFile[] = [
  {
    name: "install.sh",
    language: "bash",
    code: `pnpm add @pp-techs/bb-ui
pnpm add react react-dom tailwindcss

# Then import the theme once, in your main stylesheet.
echo '@import "@pp-techs/bb-ui/globals.css";' >> src/index.css
`,
  },
  {
    name: "app.tsx",
    language: "tsx",
    code: `import { Button } from "@pp-techs/bb-ui/components/button";
import { TooltipProvider } from "@pp-techs/bb-ui/components/tooltip";

export function App() {
  return (
    <TooltipProvider>
      <Button onClick={() => console.log("clicked")}>Hello</Button>
    </TooltipProvider>
  );
}
`,
  },
  {
    name: "vite.config.ts",
    language: "ts",
    code: `import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
`,
  },
];
