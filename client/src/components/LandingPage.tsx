import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Twitter, MessageCircle, Wallet } from "lucide-react";

export default function LandingPage() {
  const [walletAddress, setWalletAddress] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!walletAddress.trim()) {
      setErrorMessage("Please enter a wallet address");
      setSuccessMessage("");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch("/api/whitelist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ wallet: walletAddress }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage("✅ Thanks for joining the whitelist!");
        setWalletAddress("");
      } else {
        setErrorMessage(data.message || "Failed to submit wallet address");
      }
    } catch (error) {
      setErrorMessage("Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#6C63FF] to-[#8E44AD] flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full flex flex-col items-center space-y-8 md:space-y-12">
        {/* Mascot SVG */}
        <div className="w-32 h-32 md:w-48 md:h-48 mb-4 md:mb-8">
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="mascotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#ffffff", stopOpacity: 0.95 }} />
                <stop offset="100%" style={{ stopColor: "#f0e6ff", stopOpacity: 0.95 }} />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="80" fill="url(#mascotGradient)" />
            <circle cx="75" cy="85" r="8" fill="#6C63FF" />
            <circle cx="125" cy="85" r="8" fill="#6C63FF" />
            <path
              d="M 70 120 Q 100 135 130 120"
              stroke="#6C63FF"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="60" cy="70" r="15" fill="url(#mascotGradient)" opacity="0.8" />
            <circle cx="140" cy="70" r="15" fill="url(#mascotGradient)" opacity="0.8" />
          </svg>
        </div>

        {/* Headline */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white" data-testid="text-headline">
            Join the NFT Whitelist
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto" data-testid="text-subheadline">
            Follow us, join our Discord, and submit your wallet to get early access.
          </p>
        </div>

        {/* Social Buttons */}
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto items-center">
          <Button
            asChild
            className="bg-white text-[#6C63FF] hover:bg-white/90 px-8 py-6 text-lg rounded-full w-full md:w-auto hover-elevate active-elevate-2"
            data-testid="button-twitter"
          >
            <a
              href="https://twitter.com/yourproject"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Twitter className="w-5 h-5" />
              Follow on Twitter
            </a>
          </Button>
          <Button
            asChild
            className="bg-white text-[#6C63FF] hover:bg-white/90 px-8 py-6 text-lg rounded-full w-full md:w-auto hover-elevate active-elevate-2"
            data-testid="button-discord"
          >
            <a
              href="https://discord.gg/yourproject"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Join Discord
            </a>
          </Button>
        </div>

        {/* Wallet Form */}
        <div className="w-full max-w-md space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label
                htmlFor="wallet"
                className="text-sm uppercase tracking-wide text-white font-medium"
              >
                Enter your wallet address
              </Label>
              <div className="flex flex-col md:flex-row gap-3">
                <Input
                  id="wallet"
                  type="text"
                  placeholder="0x..."
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  className="bg-white text-gray-900 placeholder:text-gray-500 flex-1 px-4 py-3 rounded-lg text-base focus-visible:ring-2 focus-visible:ring-purple-400"
                  disabled={isSubmitting}
                  data-testid="input-wallet"
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#6C63FF] text-white hover:bg-[#5a54e6] px-8 py-6 text-lg rounded-lg w-full md:w-auto hover-elevate active-elevate-2"
                  data-testid="button-submit"
                >
                  <Wallet className="w-5 h-5 md:hidden" />
                  <span className="hidden md:inline">{isSubmitting ? "Submitting..." : "Submit"}</span>
                  <span className="md:hidden">{isSubmitting ? "..." : "Submit"}</span>
                </Button>
              </div>
            </div>
          </form>

          {/* Success/Error Messages */}
          {successMessage && (
            <div
              className="bg-green-500 text-white px-4 py-3 rounded-lg text-center animate-in fade-in slide-in-from-bottom-2"
              data-testid="message-success"
            >
              {successMessage}
            </div>
          )}
          {errorMessage && (
            <div
              className="bg-red-500 text-white px-4 py-3 rounded-lg text-center animate-in fade-in slide-in-from-bottom-2"
              data-testid="message-error"
            >
              {errorMessage}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-auto pt-12 text-center space-y-2">
          <p className="text-sm text-white/70" data-testid="text-footer">
            © 2025 YourProjectName
          </p>
          <a
            href="/admin"
            className="text-sm text-white/60 hover:text-white/90 underline block"
            data-testid="link-admin"
          >
            Admin Panel
          </a>
        </footer>
      </div>
    </div>
  );
}
