"use client";

import { useState, type FormEvent } from "react";

export function PrayerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Web3Forms required access key
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "");
    formData.append("subject", "Ý Nguyện Cầu Nguyện mới (31 Ngày Với Thánh I-Nhã)");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });

      const result = await res.json();

      if (result.success) {
        setSubmitted(true);
        form.reset();
        setTimeout(() => {
          setSubmitted(false);
        }, 6000);
      } else {
        setError(result.message || "Có lỗi xảy ra khi gửi ý nguyện. Xin vui lòng thử lại.");
      }
    } catch (err) {
      setError("Không thể kết nối tới máy chủ. Xin vui lòng kiểm tra kết nối mạng.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-gradient-to-b from-parchment-dark/70 to-parchment py-16 md:py-24">
      <div className="mx-auto max-w-2xl px-6">
        <div className="text-center mb-10">
          <span className="mb-4 inline-block text-3xl text-accent-gold drop-shadow-sm">
            &#10013;
          </span>
          <h2 className="mb-4 font-[family-name:var(--font-lora)] text-3xl font-bold tracking-tight text-accent-navy md:text-4xl">
            Ý Nguyện Cầu Nguyện
          </h2>
          <p className="mx-auto max-w-lg font-[family-name:var(--font-source-serif)] text-base italic leading-relaxed text-text-secondary md:text-lg">
            "Trong tĩnh lặng, mọi lời nguyện xin đều được thấu suốt."
            <br className="mb-2" />
            Xin hãy chia sẻ ý nguyện của bạn để chúng tôi cùng đồng hành.
          </p>
        </div>

        <div className="rounded-xl border border-border-light/60 bg-parchment p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:p-10 md:p-12">
          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center py-6">
              <span className="mb-4 text-4xl text-accent-gold/50">&#10013;</span>
              <p className="font-[family-name:var(--font-lora)] text-xl text-accent-navy">
                Ý nguyện của bạn đã được ghi nhận.
              </p>
              <p className="mt-4 font-[family-name:var(--font-source-serif)] text-base text-text-secondary italic">
                &ldquo;Xin bình an của Chúa thương ngự trị trong tâm hồn bạn.&rdquo;
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-[family-name:var(--font-source-serif)] text-sm font-semibold text-accent-navy/80"
                >
                  Tên của bạn
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-md border border-border-light/80 bg-parchment-dark/30 px-4 py-3 text-sm text-text-primary transition-colors placeholder:text-text-secondary/40 hover:border-accent-navy/30 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:bg-parchment focus:outline-none"
                  placeholder="Ví dụ: Giuse Nguyễn..."
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-[family-name:var(--font-source-serif)] text-sm font-semibold text-accent-navy/80"
                >
                  Email{" "}
                  <span className="font-normal text-text-secondary/50 italic">
                    (không bắt buộc)
                  </span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full rounded-md border border-border-light/80 bg-parchment-dark/30 px-4 py-3 text-sm text-text-primary transition-colors placeholder:text-text-secondary/40 hover:border-accent-navy/30 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:bg-parchment focus:outline-none"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="intention"
                  className="mb-2 block font-[family-name:var(--font-source-serif)] text-sm font-semibold text-accent-navy/80"
                >
                  Ý nguyện cầu nguyện
                </label>
                <textarea
                  id="intention"
                  name="intention"
                  required
                  rows={5}
                  className="w-full resize-none rounded-md border border-border-light/80 bg-parchment-dark/30 px-4 py-3 text-sm leading-relaxed text-text-primary transition-colors placeholder:text-text-secondary/40 hover:border-accent-navy/30 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:bg-parchment focus:outline-none"
                  placeholder="Xin tâm tình chia sẻ ý nguyện của bạn tại đây..."
                />
              </div>

              <div className="pt-2">
                {error && (
                  <p className="mb-4 text-sm text-red-600 font-medium">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-md bg-accent-navy px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-accent-navy-light hover:shadow-lg focus:ring-2 focus:ring-accent-gold focus:ring-offset-2 focus:ring-offset-parchment focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  <span className="text-accent-gold transition-transform group-hover:scale-110">
                    {isSubmitting ? "..." : "✝"}
                  </span>
                  {isSubmitting ? "Đang gửi..." : "Gửi Ý Nguyện"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

