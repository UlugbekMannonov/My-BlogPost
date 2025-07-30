"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import {
  Check,
  Copy,
  Moon,
  Sun,
  Palette,
  Type,
  Layout,
  Layers,
} from "lucide-react";

// Color palette data extracted from your CSS variables
const colorPalette = {
  semantic: [
    {
      name: "Background",
      cssVar: "--background",
      description: "Main background color",
    },
    {
      name: "Foreground",
      cssVar: "--foreground",
      description: "Primary text color",
    },
    {
      name: "Primary",
      cssVar: "--primary",
      description: "Brand primary color",
    },
    {
      name: "Primary Foreground",
      cssVar: "--primary-foreground",
      description: "Text on primary",
    },
    {
      name: "Secondary",
      cssVar: "--secondary",
      description: "Secondary accent color",
    },
    {
      name: "Secondary Foreground",
      cssVar: "--secondary-foreground",
      description: "Text on secondary",
    },
    { name: "Muted", cssVar: "--muted", description: "Muted background" },
    {
      name: "Muted Foreground",
      cssVar: "--muted-foreground",
      description: "Muted text",
    },
    { name: "Accent", cssVar: "--accent", description: "Accent color" },
    {
      name: "Accent Foreground",
      cssVar: "--accent-foreground",
      description: "Text on accent",
    },
    {
      name: "Destructive",
      cssVar: "--destructive",
      description: "Error/danger color",
    },
    { name: "Border", cssVar: "--border", description: "Border color" },
    { name: "Ring", cssVar: "--ring", description: "Focus ring color" },
  ],
  charts: [
    {
      name: "Chart 1",
      cssVar: "--chart-1",
      description: "Primary chart color",
    },
    {
      name: "Chart 2",
      cssVar: "--chart-2",
      description: "Secondary chart color",
    },
    {
      name: "Chart 3",
      cssVar: "--chart-3",
      description: "Tertiary chart color",
    },
    {
      name: "Chart 4",
      cssVar: "--chart-4",
      description: "Quaternary chart color",
    },
    {
      name: "Chart 5",
      cssVar: "--chart-5",
      description: "Quinary chart color",
    },
  ],
  surfaces: [
    { name: "Card", cssVar: "--card", description: "Card background" },
    {
      name: "Card Foreground",
      cssVar: "--card-foreground",
      description: "Text on cards",
    },
    { name: "Popover", cssVar: "--popover", description: "Popover background" },
    {
      name: "Popover Foreground",
      cssVar: "--popover-foreground",
      description: "Text on popovers",
    },
  ],
};

const typographyExamples = [
  {
    class: "text-4xl font-bold",
    label: "Display Large",
    text: "The quick brown fox",
  },
  {
    class: "text-3xl font-bold",
    label: "Display Medium",
    text: "The quick brown fox",
  },
  {
    class: "text-2xl font-bold",
    label: "Display Small",
    text: "The quick brown fox",
  },
  {
    class: "text-xl font-semibold",
    label: "Heading Large",
    text: "The quick brown fox jumps over",
  },
  {
    class: "text-lg font-semibold",
    label: "Heading Medium",
    text: "The quick brown fox jumps over",
  },
  {
    class: "text-base font-semibold",
    label: "Heading Small",
    text: "The quick brown fox jumps over",
  },
  {
    class: "text-base font-normal",
    label: "Body Large",
    text: "The quick brown fox jumps over the lazy dog. This is a longer text example to show how body text looks in paragraphs.",
  },
  {
    class: "text-sm font-normal",
    label: "Body Medium",
    text: "The quick brown fox jumps over the lazy dog. This is a longer text example to show how body text looks in paragraphs.",
  },
  {
    class: "text-xs font-normal",
    label: "Body Small",
    text: "The quick brown fox jumps over the lazy dog. This is a longer text example.",
  },
  {
    class: "text-xs font-medium text-muted-foreground",
    label: "Caption",
    text: "Supporting text and captions",
  },
  {
    class: "font-mono text-sm",
    label: "Code",
    text: "const example = 'Hello World';",
  },
];

function ColorSwatch({
  color,
}: {
  color: { name: string; cssVar: string; description: string };
}) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative">
      <div
        className="h-20 w-full rounded-t-lg border shadow-sm"
        style={{ backgroundColor: `oklch(var(${color.cssVar}))` }}
      />
      <div className="rounded-b-lg border border-t-0 bg-card p-3">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-medium">{color.name}</h4>
            <p className="text-xs text-muted-foreground">{color.description}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => copyToClipboard(color.cssVar)}
          >
            {copied ? (
              <Check className="size-4" />
            ) : (
              <Copy className="size-4" />
            )}
          </Button>
        </div>
        <code className="text-xs text-muted-foreground font-mono mt-1 block">
          {color.cssVar}
        </code>
      </div>
    </div>
  );
}

function ButtonShowcase() {
  const variants = [
    "default",
    "secondary",
    "outline",
    "ghost",
    "destructive",
    "link",
  ] as const;
  const sizes = ["sm", "default", "lg"] as const;

  return (
    <div className="space-y-6">
      {/* Variants */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Button Variants</h4>
        <div className="flex flex-wrap gap-3">
          {variants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant.charAt(0).toUpperCase() + variant.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Button Sizes</h4>
        <div className="flex items-center gap-3">
          {sizes.map((size) => (
            <Button key={size} size={size}>
              Size {size}
            </Button>
          ))}
          <Button size="icon">
            <Palette className="size-4" />
          </Button>
        </div>
      </div>

      {/* States */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Button States</h4>
        <div className="flex gap-3">
          <Button>Normal</Button>
          <Button className="hover:bg-primary/90">Hover</Button>
          <Button disabled>Disabled</Button>
        </div>
      </div>
    </div>
  );
}

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <Button variant="outline" size="icon" onClick={toggleTheme}>
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}

function SpacingShowcase() {
  const spacingValues = [
    { class: "p-1", label: "p-1", value: "4px" },
    { class: "p-2", label: "p-2", value: "8px" },
    { class: "p-4", label: "p-4", value: "16px" },
    { class: "p-6", label: "p-6", value: "24px" },
    { class: "p-8", label: "p-8", value: "32px" },
  ];

  const radiusValues = [
    { class: "rounded-sm", label: "sm", css: "calc(var(--radius) - 4px)" },
    { class: "rounded-md", label: "md", css: "calc(var(--radius) - 2px)" },
    { class: "rounded-lg", label: "lg", css: "var(--radius)" },
    { class: "rounded-xl", label: "xl", css: "calc(var(--radius) + 4px)" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-lg font-semibold mb-4">Spacing Scale</h4>
        <div className="flex flex-wrap gap-4">
          {spacingValues.map((spacing) => (
            <div key={spacing.class} className="text-center">
              <div className={`bg-primary ${spacing.class} mb-2`}>
                <div className="bg-background rounded"></div>
              </div>
              <div className="text-xs">
                <code className="font-mono">{spacing.label}</code>
                <div className="text-muted-foreground">{spacing.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-lg font-semibold mb-4">Border Radius</h4>
        <div className="flex flex-wrap gap-4">
          {radiusValues.map((radius) => (
            <div key={radius.class} className="text-center">
              <div
                className={`bg-primary w-16 h-16 ${radius.class} mb-2`}
              ></div>
              <div className="text-xs">
                <code className="font-mono">{radius.label}</code>
                <div className="text-muted-foreground text-xs">
                  {radius.css}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Design System</h1>
              <p className="text-sm text-muted-foreground">
                Comprehensive showcase of colors, typography, and components
              </p>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-6 py-8">
        <div className="space-y-12">
          {/* Color Palette Section */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Palette className="size-6" />
              <h2 className="text-3xl font-bold">Color Palette</h2>
            </div>
            <p className="text-muted-foreground mb-8">
              Our design system uses OKLCH color space for perceptually uniform
              colors with full light/dark mode support.
            </p>

            <div className="space-y-8">
              {/* Semantic Colors */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Semantic Colors</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {colorPalette.semantic.map((color) => (
                    <ColorSwatch key={color.cssVar} color={color} />
                  ))}
                </div>
              </div>

              {/* Chart Colors */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Chart Colors</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                  {colorPalette.charts.map((color) => (
                    <ColorSwatch key={color.cssVar} color={color} />
                  ))}
                </div>
              </div>

              {/* Surface Colors */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Surface Colors</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {colorPalette.surfaces.map((color) => (
                    <ColorSwatch key={color.cssVar} color={color} />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Typography Section */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Type className="size-6" />
              <h2 className="text-3xl font-bold">Typography</h2>
            </div>
            <p className="text-muted-foreground mb-8">
              Typography system using Geist Sans for interface text and Geist
              Mono for code.
            </p>

            <div className="space-y-6">
              {/* Font Families */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Font Families</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-sans">Geist Sans</CardTitle>
                      <CardDescription>Primary interface font</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="font-sans text-lg">
                        A modern and clean sans-serif typeface designed for
                        optimal readability in digital interfaces.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="font-mono">Geist Mono</CardTitle>
                      <CardDescription>Monospace font for code</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <pre className="font-mono text-sm bg-muted p-3 rounded">
                        {`function hello() {
  return "Hello World!";
}`}
                      </pre>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Type Scale */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Type Scale</h3>
                <div className="space-y-4">
                  {typographyExamples.map((example, index) => (
                    <div
                      key={index}
                      className="flex flex-col lg:flex-row lg:items-center gap-4 py-4 border-b border-border/50"
                    >
                      <div className="lg:w-32 flex-shrink-0">
                        <code className="text-xs text-muted-foreground font-mono">
                          {example.label}
                        </code>
                      </div>
                      <div className="flex-1">
                        <p className={example.class}>{example.text}</p>
                      </div>
                      <div className="lg:w-48 flex-shrink-0">
                        <code className="text-xs text-muted-foreground font-mono">
                          {example.class}
                        </code>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Components Section */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Layers className="size-6" />
              <h2 className="text-3xl font-bold">Components</h2>
            </div>
            <p className="text-muted-foreground mb-8">
              Component variants built with Radix UI primitives and styled with
              Tailwind CSS.
            </p>

            <div className="space-y-8">
              {/* Buttons */}
              <Card>
                <CardHeader>
                  <CardTitle>Buttons</CardTitle>
                  <CardDescription>
                    Interactive elements with multiple variants, sizes, and
                    states
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ButtonShowcase />
                </CardContent>
              </Card>

              {/* Form Elements */}
              <Card>
                <CardHeader>
                  <CardTitle>Form Elements</CardTitle>
                  <CardDescription>
                    Input fields and form controls with consistent styling
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        type="email"
                        id="email"
                        placeholder="Enter your email"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        type="password"
                        id="password"
                        placeholder="Enter your password"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Cards */}
              <Card>
                <CardHeader>
                  <CardTitle>Cards</CardTitle>
                  <CardDescription>
                    Flexible containers for content organization
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Basic Card</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          A simple card with header and content.
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">
                          Card with Description
                        </CardTitle>
                        <CardDescription>
                          This card includes a description in the header.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          Content area with additional information.
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="bg-muted">
                      <CardHeader>
                        <CardTitle className="text-lg">Muted Card</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          A card with muted background styling.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Layout & Spacing */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Layout className="size-6" />
              <h2 className="text-3xl font-bold">Layout & Spacing</h2>
            </div>
            <p className="text-muted-foreground mb-8">
              Consistent spacing scale and border radius system for harmonious
              layouts.
            </p>

            <Card>
              <CardContent className="pt-6">
                <SpacingShowcase />
              </CardContent>
            </Card>
          </section>

          {/* Usage Guidelines */}
          <section>
            <h2 className="text-3xl font-bold mb-6">Usage Guidelines</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Accessibility</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    • All colors meet WCAG 2.1 AA contrast requirements
                  </p>
                  <p className="text-sm text-muted-foreground">
                    • Focus indicators are clearly visible with ring utilities
                  </p>
                  <p className="text-sm text-muted-foreground">
                    • Components support keyboard navigation and screen readers
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Dark Mode</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    • Automatic theme switching based on system preference
                  </p>
                  <p className="text-sm text-muted-foreground">
                    • OKLCH colors ensure consistent appearance across modes
                  </p>
                  <p className="text-sm text-muted-foreground">
                    • All components adapt seamlessly to theme changes
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
