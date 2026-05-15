// app/terms/page.tsx
export default function TermsPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Terms of Service</h1>
        
        <div className="prose prose-invert max-w-none">
          <p className="text-zinc-400 mb-10 text-center">
            Last updated: May 14, 2026
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">1. Acceptance of Terms</h2>
          <p className="text-zinc-300">
            By accessing or using Karaneko, you agree to be bound by these Terms of Service 
            and all applicable laws and regulations.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">2. User Accounts</h2>
          <p className="text-zinc-300">
            You are responsible for maintaining the confidentiality of your account and password. 
            You agree to accept responsibility for all activities that occur under your account.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">3. Content &amp; YouTube Usage</h2>
          <p className="text-zinc-300">
            Karaneko uses the YouTube API to search and play songs. Users must comply with 
            YouTube&apos;s Terms of Service and copyright laws. We do not host any copyrighted 
            music content ourselves.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">4. Prohibited Activities</h2>
          <ul className="list-disc pl-6 text-zinc-300 space-y-2">
            <li>Using the app for any illegal purpose</li>
            <li>Attempting to bypass rate limits or security measures</li>
            <li>Harassing other users</li>
            <li>Uploading or sharing inappropriate content</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">5. Termination</h2>
          <p className="text-zinc-300">
            We reserve the right to suspend or terminate your account at any time for violations 
            of these terms.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">6. Disclaimer</h2>
          <p className="text-zinc-300">
            The service is provided &quot;as is&quot; without any warranties. We are not responsible 
            for any voice scoring accuracy or availability of songs.
          </p>

          <div className="mt-12 pt-8 border-t border-zinc-800 text-center text-sm text-zinc-500">
            <p>
              If you have any questions about these Terms, please contact us through the{' '}
              <a href="/contact" className="text-violet-400 hover:underline">
                Contact page
              </a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}