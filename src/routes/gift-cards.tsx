import { createFileRoute } from "@tanstack/react-router";
import { useRef, useEffect, useState } from "react";
import { Gift, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, seo } from "@/components/site/SiteHeader";
import { formatCad } from "@/lib/salon-data";
import { giftCardSchema } from "@/lib/salon-experience";
export const Route = createFileRoute("/gift-cards")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Gift cards: Velvet Glow Salon",
      "Give a little time for beauty with Velvet Glow Salon gift cards. Choose $50, $100, $250 or a custom amount and personalize your preview.",
    ),
  component: GiftCards,
});
function GiftCards() {
  const [option, setOption] = useState<number | "custom">(100);
  const [custom, setCustom] = useState("150");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (confirmed) ref.current?.focus();
  }, [confirmed]);
  const amount = option === "custom" ? Number(custom) : option;
  return (
    <>
      <PageIntro eyebrow="Gift cards" title="Give a moment of glow.">
        For a celebration, a thank-you, or simply because. A thoughtful invitation to take
        time for yourself.
      </PageIntro>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-2">
        <div className="self-start">
          <div className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-lg border border-champagne bg-primary p-8 text-primary-foreground shadow-soft">
            <div className="flex justify-between">
              <p className="font-display text-3xl">
                Velvet Glow
                <span className="mt-1 block font-sans text-xs tracking-[0.25em] text-champagne uppercase">
                  Salon · Gift card
                </span>
              </p>
              <Gift className="h-7 w-7 text-champagne" />
            </div>
            <div className="my-8">
              <p className="font-display text-5xl">
                {Number.isFinite(amount) && amount >= 0 && amount <= 1000 ? formatCad(amount) : "…"}
              </p>
              <p className="mt-3 break-words">For {recipient.trim() || "someone lovely"}</p>
              <p className="mt-2 break-words text-sm text-primary-foreground/75">
                {message || "A little time, just for you."}
              </p>
            </div>
            <p className="text-xs text-champagne">Portfolio preview · no monetary value</p>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Redeemable towards services in the sample salon experience. The new-client offer does
            not apply to gift card purchases.
          </p>
        </div>
        {confirmed ? (
          <div className="self-start border-t border-champagne pt-8">
            <Check className="h-8 w-8 text-gold-ink" />
            <span className="mt-4 inline-block rounded-full border border-champagne px-3 py-1 text-xs">
              Demo
            </span>
            <h2 ref={ref} tabIndex={-1} className="mt-4 text-4xl outline-none">
              A lovely gift, previewed.
            </h2>
            <p className="mt-5">
              {formatCad(amount)} for {recipient || "someone lovely"}.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              No payment was taken, no gift card was issued, and nothing was sent or saved.
            </p>
            <Button className="mt-8 min-h-12 rounded-full" onClick={() => setConfirmed(false)}>
              Create another gift
            </Button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              const result = giftCardSchema.safeParse({ amount, recipient, message });
              if (!result.success) {
                setError(result.error.issues[0]?.message ?? "Please check your gift card.");
                return;
              }
              setError("");
              setConfirmed(true);
            }}
          >
            <fieldset>
              <legend className="font-display text-3xl">Choose your gift</legend>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {([50, 100, 250, "custom"] as const).map((value) => (
                  <Button
                    key={value}
                    variant={option === value ? "default" : "outline"}
                    className="min-h-16"
                    aria-pressed={option === value}
                    onClick={() => setOption(value)}
                    type="button"
                  >
                    {value === "custom" ? "Custom amount" : formatCad(value)}
                  </Button>
                ))}
              </div>
              {option === "custom" && (
                <label className="mt-5 block text-sm">
                  Custom amount (CAD)
                  <input
                    type="number"
                    min="10"
                    max="1000"
                    step="0.01"
                    className="mt-2 min-h-12 w-full border border-input bg-card px-4"
                    value={custom}
                    onChange={(e) => setCustom(e.target.value)}
                  />
                  <span className="mt-2 block text-xs text-muted-foreground">$10 to $1,000</span>
                </label>
              )}
            </fieldset>
            <label className="mt-7 block text-sm">
              Recipient name (optional)
              <input
                maxLength={100}
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="mt-2 min-h-12 w-full border border-input bg-card px-4"
              />
            </label>
            <label className="mt-5 block text-sm">
              A personal message (optional)
              <textarea
                maxLength={250}
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-2 w-full border border-input bg-card p-4"
              />
            </label>
            {error && (
              <p className="mt-4 text-sm text-destructive" role="alert">
                {error}
              </p>
            )}
            <p className="mt-5 text-xs text-muted-foreground">
              Demo purchase only. No payment is taken, nothing is delivered and recipient details are not saved.
            </p>
            <Button type="submit" className="mt-6 min-h-12 w-full rounded-full">
              Purchase
            </Button>
          </form>
        )}
      </section>
    </>
  );
}
