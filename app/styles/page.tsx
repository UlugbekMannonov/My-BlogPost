export default function StylesPage() {
  return (
    <div className="container mx-auto p-8 font-[var(--font-inter)]">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">
        Typography & Styles
      </h1>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Font Family: Inter
        </h2>
        <div className="space-y-4">
          <p className="text-lg">
            This page demonstrates the Inter font family in use. Inter is a
            modern, clean typeface designed specifically for user interfaces.
          </p>
          <p className="text-base text-gray-600">
            The font is applied using the CSS variable{" "}
            <code className="bg-gray-100 px-2 py-1 rounded">--font-inter</code>
            that was configured in the root layout.
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Font Weights
        </h2>
        <div className="space-y-3">
          <p className="font-thin text-lg">
            Thin (100) - The quick brown fox jumps over the lazy dog
          </p>
          <p className="font-extralight text-lg">
            Extra Light (200) - The quick brown fox jumps over the lazy dog
          </p>
          <p className="font-light text-lg">
            Light (300) - The quick brown fox jumps over the lazy dog
          </p>
          <p className="font-normal text-lg">
            Regular (400) - The quick brown fox jumps over the lazy dog
          </p>
          <p className="font-medium text-lg">
            Medium (500) - The quick brown fox jumps over the lazy dog
          </p>
          <p className="font-semibold text-lg">
            Semi Bold (600) - The quick brown fox jumps over the lazy dog
          </p>
          <p className="font-bold text-lg">
            Bold (700) - The quick brown fox jumps over the lazy dog
          </p>
          <p className="font-extrabold text-lg">
            Extra Bold (800) - The quick brown fox jumps over the lazy dog
          </p>
          <p className="font-black text-lg">
            Black (900) - The quick brown fox jumps over the lazy dog
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Font Sizes
        </h2>
        <div className="space-y-3">
          <p className="text-xs">
            Extra Small (12px) - Perfect for captions and fine print
          </p>
          <p className="text-sm">
            Small (14px) - Great for secondary text and labels
          </p>
          <p className="text-base">Base (16px) - Standard body text size</p>
          <p className="text-lg">Large (18px) - Emphasized body text</p>
          <p className="text-xl">
            Extra Large (20px) - Subheadings and important text
          </p>
          <p className="text-2xl">2XL (24px) - Section headings</p>
          <p className="text-3xl">3XL (30px) - Page headings</p>
          <p className="text-4xl">4XL (36px) - Hero headings</p>
          <p className="text-5xl">5XL (48px) - Display headings</p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Letter Spacing
        </h2>
        <div className="space-y-3">
          <p className="tracking-tighter text-lg">
            Tighter - Letter spacing demonstration
          </p>
          <p className="tracking-tight text-lg">
            Tight - Letter spacing demonstration
          </p>
          <p className="tracking-normal text-lg">
            Normal - Letter spacing demonstration
          </p>
          <p className="tracking-wide text-lg">
            Wide - Letter spacing demonstration
          </p>
          <p className="tracking-wider text-lg">
            Wider - Letter spacing demonstration
          </p>
          <p className="tracking-widest text-lg">
            Widest - Letter spacing demonstration
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Line Height
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="font-medium mb-2">Tight Line Height</h3>
            <p className="leading-tight text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-2">Normal Line Height</h3>
            <p className="leading-normal text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-2">Relaxed Line Height</h3>
            <p className="leading-relaxed text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Text Colors
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className="text-gray-900">Gray 900 - Primary text</p>
            <p className="text-gray-700">Gray 700 - Secondary text</p>
            <p className="text-gray-500">Gray 500 - Tertiary text</p>
            <p className="text-gray-400">Gray 400 - Disabled text</p>
          </div>
          <div className="space-y-2">
            <p className="text-blue-600">Blue 600 - Links and actions</p>
            <p className="text-green-600">Green 600 - Success states</p>
            <p className="text-red-600">Red 600 - Error states</p>
            <p className="text-yellow-600">Yellow 600 - Warning states</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Sample Content
        </h2>
        <article className="prose prose-gray max-w-none">
          <h3>Article Heading</h3>
          <p>
            This is a sample paragraph to demonstrate how the Inter font looks
            in a typical blog post or article context. The Inter font family
            provides excellent readability for both digital screens and print
            media.
          </p>
          <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600">
            &ldquo;Typography is the craft of endowing human language with a
            durable visual form.&rdquo; - Robert Bringhurst
          </blockquote>
          <p>
            Inter was designed by Rasmus Andersson specifically for computer
            screens. It features a tall x-height to aid in readability of
            mixed-case and lower-case text.
          </p>
        </article>
      </section>
    </div>
  );
}
