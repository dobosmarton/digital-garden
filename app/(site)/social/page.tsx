import { Metadata } from "next";
import Image from "next/image";
import { Mail } from "lucide-react";

import { defaultAuthor } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/frame";
import { CopyButton } from "@/components/copy-button";
import NewsletterSubscribe from "@/components/newsletter-subscribe";
import { SocialButton } from "@/components/social-button";

export const metadata: Metadata = {
  title: "Social Links",
  description: "My social profiles, courses, and downloads",
};

const linkClass = "h-12 w-full justify-start border-foreground/10 bg-card px-4";

export default function SocialPage() {
  return (
    <>
      <div className="container max-w-6xl pt-6 pb-10">
        <div className="max-w-3xl">
          <PageHeader label="My socials" title={defaultAuthor.name} className="mb-2" />
          <p className="mb-8 text-muted-foreground">{defaultAuthor.handle}</p>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <Image
              src="/profile.jpg"
              alt={defaultAuthor.name}
              width={160}
              height={160}
              className="size-28 shrink-0 rounded-full border border-foreground/10 sm:size-40"
            />
            <div className="flex w-full flex-col gap-2">
              {defaultAuthor.socialProfiles.map((platform) => (
                <SocialButton key={platform.name} variant="outline" className={linkClass} platform={platform} />
              ))}
              <CopyButton variant="outline" className={linkClass} copyText={defaultAuthor.email}>
                <Mail className="mr-2 h-5 w-5" /> Copy my email address
              </CopyButton>
            </div>
          </div>
        </div>
      </div>
      <NewsletterSubscribe
        title="I also write deep dives in email"
        description="I write about software engineering — building things on the internet, working with AI, and the messy parts no one explains. New posts straight to your inbox. Unsubscribe whenever."
        buttonText="Send me the emails"
      />
    </>
  );
}
