import React from "react";
import { Text } from "react-native";

interface MarkdownTextProps {
  text: string;
  style: any;
  isDark: boolean;
  numberOfLines?: number;
}

export const MarkdownText = ({
  text,
  style,
  isDark,
  numberOfLines,
}: MarkdownTextProps) => {
  if (!text) return <Text style={style}>No content</Text>;

  const lines = text.split("\n");

  return (
    <Text style={style} numberOfLines={numberOfLines}>
      {lines.map((line, lineIndex) => {
        let content = line;
        let lineStyle: any = {};

        if (line.startsWith("# ")) {
          content = line.substring(2);
          lineStyle = { fontSize: 20, fontFamily: "Inter-Bold", marginTop: 4 };
        } else if (line.startsWith("## ")) {
          content = line.substring(3);
          lineStyle = { fontSize: 18, fontFamily: "Inter-Bold", marginTop: 2 };
        } else if (line.startsWith("- ") || line.startsWith("* ")) {
          content = "• " + line.substring(2);
        } else if (/^\d+\. /.test(line)) {
        }

        const parts = content.split(/(\*\*.*?\*\*|__.*?__|[*_].*?[*_])/g);

        return (
          <Text key={lineIndex} style={lineStyle}>
            {parts.map((part, index) => {
              if (
                (part.startsWith("**") && part.endsWith("**")) ||
                (part.startsWith("__") && part.endsWith("__"))
              ) {
                return (
                  <Text key={index} style={{ fontFamily: "Inter-Bold" }}>
                    {part.substring(2, part.length - 2)}
                  </Text>
                );
              }
              if (
                (part.startsWith("*") && part.endsWith("*")) ||
                (part.startsWith("_") && part.endsWith("_"))
              ) {
                return (
                  <Text key={index} style={{ fontStyle: "italic" }}>
                    {part.substring(1, part.length - 1)}
                  </Text>
                );
              }
              return part;
            })}
            {lineIndex < lines.length - 1 ? "\n" : ""}
          </Text>
        );
      })}
    </Text>
  );
};
