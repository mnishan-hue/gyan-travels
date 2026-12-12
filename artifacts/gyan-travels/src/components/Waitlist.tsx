import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, User, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useJoinWaitlist, useGetWaitlistCount, getGetWaitlistCountQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { WaitlistSuccessModal } from "./WaitlistSuccessModal";

export function Waitlist() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const countQuery = useGetWaitlistCount();
  const joinMutation = useJoinWaitlist();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    joinMutation.mutate(
      { data: { email, name: name || undefined } },
      {
        onSuccess: () => {
          setName("");
          setEmail("");
          queryClient.invalidateQueries({ queryKey: getGetWaitlistCountQueryKey() });
          setShowSuccess(true);
        },
        onError: (err: unknown) => {
          const error = err as { data?: { error?: string }; body?: { error?: string }; message?: string };
          const msg = error?.data?.error || error?.body?.error || error?.message || "Something went wrong. Please try again.";
          toast({
            variant: "destructive",
            title: "Unable to join waitlist",
            description: msg,
          });
        },
      }
    );
  };

  const count = countQuery.data?.count ?? 0;

  return (
    <>
      {showSuccess && <WaitlistSuccessModal onClose={() => setShowSuccess(false)} />}
      <section id="waitlist" className="relative py-24 scroll-mt-20" style={{ background: "#EAE6DF" }}>
        <div className="absolute top-0 inset-x-0 h-px hairline-gold" />
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#101F1C] shimmer-gold border border-[#34433D] rounded-2xl max-w-2xl mx-auto p-8 md:p-12 text-center shadow-[inset_0_1px_0_rgba(235,211,165,0.12),0_28px_64px_-16px_rgba(12,23,21,0.45)]"
          >
            {count > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-2 mb-5"
              >
                <Users size={14} className="text-[#D9B77A]" />
                <span className="text-[#EBD3A5] text-xs font-medium uppercase tracking-[0.2em] tabular-nums">
                  {count === 1
                    ? "1 traveler has already joined"
                    : `${count.toLocaleString()} travelers have already joined`}
                </span>
              </motion.div>
            )}

            <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-[-0.02em] text-white mb-4 leading-[1.04]">
              Experience <span className="text-gradient-gold italic font-semibold">Luxury</span>
            </h2>
            <p className="text-[#F5F2EC]/80 text-lg mb-8 leading-relaxed">
              Be among the first to experience India's most premium bus travel.
              Waitlist members get priority booking access and exclusive launch discounts.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#626762]" size={18} />
                  <input
                    type="text"
                    aria-label="Your name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-14 rounded-xl pl-12 pr-4 bg-white border border-[#D8D4CC] text-[#171917] placeholder:text-[#626762] text-sm font-medium outline-none focus:ring-2 focus:ring-[#D9B77A]"
                  />
                </div>
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#626762]" size={18} />
                  <input
                    type="email"
                    aria-label="Email address"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full h-14 rounded-xl pl-12 pr-4 bg-white border border-[#D8D4CC] text-[#171917] placeholder:text-[#626762] text-sm font-medium outline-none focus:ring-2 focus:ring-[#D9B77A]"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={joinMutation.isPending}
                className="h-14 w-full rounded-xl font-bold text-sm text-[#101F1C] border-0 glow-primary"
                style={{ background: "linear-gradient(135deg, #D9B77A, #EBD3A5)" }}
              >
                {joinMutation.isPending ? "Joining..." : "Join Waitlist"}
              </Button>
            </form>

            <p className="text-[#F5F2EC]/45 text-xs mt-4">
              No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
