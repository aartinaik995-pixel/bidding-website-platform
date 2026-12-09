import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  feeBreakdown,
  feePercentLabel,
  formatMoney,
  PLATFORM,
} from "@/lib/platform";
import { pageHead } from "@/lib/seo";

const pageTitle = "How to Submit Your Website to a Leaderboard | BidMySite";
const pageDescription = `Submit your website to a public leaderboard. Rankings use verified paid bids only, with a ${formatMoney(PLATFORM.minBidCents)} minimum bid and a ${feePercentLabel()} platform fee. Bidding is not open yet.`;

const minBid = formatMoney(PLATFORM.minBidCents);
const maxBid = formatMoney(PLATFORM.maxBidCents);
const fee = feePercentLabel();
const example = feeBreakdown(2500);

export const Route = createFileRoute("/submit-website")({
  head: () =>
    pageHead({
      title: pageTitle,
      description: pageDescription,
      path: "/submit-website",
    }),
  component: SubmitWebsitePage,
});

const steps = [
  "Sign in or create an account. Submitting a website requires one.",
  "Enter your website's address. It must be a public http:// or https:// URL.",
  "Add a title of 2 to 60 characters and a description of 10 to 280 characters.",
  "Submit. Your listing is published right away and gets its own public page.",
];

function SubmitWebsitePage() {
  return (
    <div className="mx-auto max-w-content px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">
          Website directory and leaderboard
        </p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
          Submit your website to a public leaderboard
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          BidMySite is a website directory and leaderboard. Submitting your
          website gives it a public listing page with its rank, bid total and
          bid history. Submitting does not involve a bid or a payment. Bidding
          is not open yet.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-12 px-6 text-base">
            <Link to="/submit">
              Submit your website <ArrowRight />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 px-6 text-base"
          >
            <Link to="/leaderboard">View the leaderboard</Link>
          </Button>
        </div>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-12">
          <section aria-labelledby="how-to-submit">
            <h2
              id="how-to-submit"
              className="text-2xl font-extrabold sm:text-3xl"
            >
              How to submit your website
            </h2>
            <ol className="mt-5 list-decimal space-y-3 pl-6 text-muted-foreground">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="how-ranking-works">
            <h2
              id="how-ranking-works"
              className="text-2xl font-extrabold sm:text-3xl"
            >
              How the leaderboard ranks websites
            </h2>
            <p className="mt-5 text-muted-foreground">
              Websites are ranked by the total of their verified bids, highest
              first. If two websites have the same total, the one that reached
              it first ranks higher. Only payments confirmed by a connected
              payment provider count. None are connected yet, so no bid counts
              today.
            </p>
          </section>

          <section aria-labelledby="how-bidding-works">
            <h2
              id="how-bidding-works"
              className="text-2xl font-extrabold sm:text-3xl"
            >
              How bidding works
            </h2>
            <p className="mt-5 text-muted-foreground">
              Bidding is not open yet. When it opens, these rules apply:
            </p>
            <ul className="mt-4 list-disc space-y-3 pl-6 text-muted-foreground">
              <li>
                The minimum bid is {minBid} and the maximum is {maxBid}.
              </li>
              <li>
                A {fee} platform fee is added on top of each bid and shown
                before any payment.
              </li>
              <li>
                The full bid amount counts toward your website's rank. The fee
                does not.
              </li>
            </ul>
            <p className="mt-5 text-muted-foreground">
              For example, a {formatMoney(example.amountCents)} bid carries a{" "}
              {formatMoney(example.feeCents)} fee, so the total charge is{" "}
              {formatMoney(example.totalChargeCents)}, and{" "}
              {formatMoney(example.amountCents)} is added to your rank. Refund
              terms are on the{" "}
              <Link
                to="/refund-policy"
                className="font-medium text-primary hover:underline"
              >
                Refund Policy
              </Link>{" "}
              page.
            </p>
          </section>

          <section aria-labelledby="visibility">
            <h2 id="visibility" className="text-2xl font-extrabold sm:text-3xl">
              Website visibility and promotion
            </h2>
            <p className="mt-5 text-muted-foreground">
              Your listing is a public page that search engines can index, and
              visitors can reach it from the leaderboard. Visibility depends on
              who sees the leaderboard and on verified bids. BidMySite does not
              promise traffic, search rankings or sales.
            </p>
          </section>

          <section aria-labelledby="before-you-submit">
            <h2
              id="before-you-submit"
              className="text-2xl font-extrabold sm:text-3xl"
            >
              Before you submit
            </h2>
            <p className="mt-5 text-muted-foreground">
              Submissions must follow our{" "}
              <Link
                to="/terms"
                className="font-medium text-primary hover:underline"
              >
                Terms of Service
              </Link>
              . Illegal content, malware, adult content, impersonation and
              abusive submissions may be removed. Read{" "}
              <Link
                to="/how-it-works"
                className="font-medium text-primary hover:underline"
              >
                How it works
              </Link>{" "}
              for the full ranking and fee rules.
            </p>
          </section>
        </div>

        <aside className="rounded-2xl border bg-card p-6 lg:self-start">
          <h2 className="font-bold">Quick facts</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Minimum bid</dt>
              <dd className="tabular font-semibold">{minBid}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Maximum bid</dt>
              <dd className="tabular font-semibold">{maxBid}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Platform fee</dt>
              <dd className="tabular font-semibold">{fee}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Ranked by</dt>
              <dd className="font-semibold">Total verified bids</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Bidding</dt>
              <dd className="font-semibold">Not open yet</dd>
            </div>
          </dl>
          <Button asChild className="mt-6 w-full">
            <Link to="/submit">Submit your website</Link>
          </Button>
        </aside>
      </div>
    </div>
  );
}
