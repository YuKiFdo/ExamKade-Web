import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Mail, Lock, Eye, FileText, UserCheck, Smartphone, Bell, HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | ExamKade',
  description: 'Privacy Policy for ExamKade mobile application and platform, developed by Triovatetech.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-10 text-center sm:text-left border-b border-slate-200 dark:border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-3.5 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-4 border border-indigo-100 dark:border-indigo-900/50">
            <ShieldCheck className="size-4" />
            <span>Legal & Privacy</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Privacy Policy for ExamKade
          </h1>
          <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">
            Effective Date: <span className="text-slate-700 dark:text-slate-300 font-semibold">July 27, 2026</span>
          </p>
        </div>

        {/* Intro Banner */}
        <div className="mb-8 rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-800">
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Thank you for using <strong className="text-slate-900 dark:text-slate-100 font-semibold">ExamKade</strong>. This Privacy Policy explains how we collect, use, and protect your information when you use the ExamKade mobile application and platform (&quot;Application&quot;), developed by <strong className="text-slate-900 dark:text-slate-100 font-semibold">Triovatetech</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;).
          </p>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            By downloading, registering for, or using the Application, you agree to the practices described in this Privacy Policy.
          </p>
        </div>

        {/* Main Content Sections */}
        <div className="space-y-8 text-slate-700 dark:text-slate-300">

          {/* Information We Collect */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <UserCheck className="size-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Information We Collect</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              To access the content available in ExamKade, users are required to complete a one-time phone number verification.
            </p>
            <div className="mb-6 rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 border border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">During registration, we collect:</h3>
              <ul className="list-disc list-inside text-sm space-y-1 text-slate-600 dark:text-slate-300">
                <li>Your name</li>
                <li>Your mobile phone number</li>
              </ul>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                This information is collected solely to verify your account and provide access to the Application.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">Automatically collected non-personal information:</h3>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-center gap-2 rounded-lg bg-slate-50 dark:bg-slate-800/40 px-3 py-2">
                  <span className="size-1.5 rounded-full bg-indigo-500" /> Device type
                </li>
                <li className="flex items-center gap-2 rounded-lg bg-slate-50 dark:bg-slate-800/40 px-3 py-2">
                  <span className="size-1.5 rounded-full bg-indigo-500" /> Operating system
                </li>
                <li className="flex items-center gap-2 rounded-lg bg-slate-50 dark:bg-slate-800/40 px-3 py-2">
                  <span className="size-1.5 rounded-full bg-indigo-500" /> IP address
                </li>
                <li className="flex items-center gap-2 rounded-lg bg-slate-50 dark:bg-slate-800/40 px-3 py-2">
                  <span className="size-1.5 rounded-full bg-indigo-500" /> App usage information
                </li>
                <li className="flex items-center gap-2 sm:col-span-2 rounded-lg bg-slate-50 dark:bg-slate-800/40 px-3 py-2">
                  <span className="size-1.5 rounded-full bg-indigo-500" /> Crash and diagnostic data (if applicable)
                </li>
              </ul>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <Eye className="size-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">How We Use Your Information</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">We use the information we collect to:</p>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                Verify your phone number during account registration.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                Identify your account.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                Provide access to educational resources within the Application.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                Improve the performance and reliability of the Application.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                Respond to customer support requests when necessary.
              </li>
            </ul>
            <p className="mt-4 text-xs font-semibold text-slate-500 dark:text-slate-400 italic">
              We do not use your personal information for purposes unrelated to providing the Application.
            </p>
          </section>

          {/* Educational Content */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <FileText className="size-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Educational Content</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
              ExamKade provides access to educational materials, including:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <div className="rounded-lg bg-slate-100 dark:bg-slate-800 p-3 text-center">Past Papers</div>
              <div className="rounded-lg bg-slate-100 dark:bg-slate-800 p-3 text-center">Model Papers</div>
              <div className="rounded-lg bg-slate-100 dark:bg-slate-800 p-3 text-center">Term Test Papers</div>
              <div className="rounded-lg bg-slate-100 dark:bg-slate-800 p-3 text-center">School Textbooks</div>
              <div className="rounded-lg bg-slate-100 dark:bg-slate-800 p-3 text-center col-span-2 sm:col-span-2">Other Educational Resources</div>
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Your personal information is not linked to the educational content you access beyond providing your authenticated account.
            </p>
          </section>

          {/* Advertising & Third-Party Services */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <Smartphone className="size-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Advertising & Third-Party Services</h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mb-4">
              The Application may display advertisements through third-party advertising providers such as <strong>Google AdMob</strong>.
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              These providers may collect limited device information in accordance with their own privacy policies to display personalized or non-personalized advertisements.
            </p>
          </section>

          {/* Information Sharing */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <Lock className="size-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Information Sharing</h2>
            </div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">We value your privacy.</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              We do not sell, rent, or trade your personal information.
            </p>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">We may disclose information only when:</p>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                Required by law.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                Necessary to protect our legal rights.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                Required to investigate fraud or misuse of the Application.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">•</span>
                Working with trusted service providers who help us operate the Application and who are obligated to protect your information.
              </li>
            </ul>
          </section>

          {/* Data Retention & Account Deletion */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <Mail className="size-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Data Retention & Deletion</h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 mb-4">
              We retain your account information for as long as your account remains active or as required to provide our services.
            </p>
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 p-4 border border-amber-200/80 dark:border-amber-900/50">
              <p className="text-xs font-semibold text-amber-900 dark:text-amber-300 mb-1">Requesting Account Deletion:</p>
              <p className="text-xs text-amber-800 dark:text-amber-400">
                If you wish to request deletion of your account and personal information, please contact us at:
              </p>
              <a
                href="mailto:eduhub532@gmail.com"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200 hover:underline"
              >
                <Mail className="size-3.5" /> eduhub532@gmail.com
              </a>
              <p className="mt-2 text-[11px] text-amber-700 dark:text-amber-500">
                We will process your request within a reasonable period, subject to any legal obligations.
              </p>
            </div>
          </section>

          {/* Children's Privacy & Security */}
          <div className="grid sm:grid-cols-2 gap-8">
            <section className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  <Bell className="size-5" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Children&apos;s Privacy</h2>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-2">
                ExamKade is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13.
              </p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                If you believe that a child has provided personal information, please contact us immediately at{' '}
                <a href="mailto:eduhub532@gmail.com" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
                  eduhub532@gmail.com
                </a>. We will promptly remove the information.
              </p>
            </section>

            <section className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  <Lock className="size-5" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Security</h2>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-2">
                We take reasonable administrative and technical measures to protect your personal information from unauthorized access, disclosure, or misuse.
              </p>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-500 italic">
                While we strive to protect your information, no method of electronic storage or transmission over the Internet is completely secure.
              </p>
            </section>
          </div>

          {/* Your Rights & Policy Changes */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                <HelpCircle className="size-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Your Rights & Changes</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">Your Rights</h3>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  <li>• Request access to your personal information</li>
                  <li>• Request correction of inaccurate information</li>
                  <li>• Request deletion of account & personal info</li>
                  <li>• Stop using the Application by uninstalling</li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">Policy Updates</h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  We may update this Privacy Policy from time to time. Any changes will be posted on this page with a revised Effective Date.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Us & Consent */}
          <div className="rounded-2xl bg-indigo-600 text-white p-6 sm:p-8 shadow-md">
            <h2 className="text-xl font-bold mb-2">Contact Us & Consent</h2>
            <p className="text-xs text-indigo-100 leading-relaxed mb-4">
              By downloading, registering for, or using ExamKade, you acknowledge that you have read and understood this Privacy Policy and agree to the collection and use of your information as described above.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-indigo-500/50 pt-4 text-xs">
              <div>
                <p className="font-bold text-sm">Triovatetech</p>
                <p className="text-indigo-200">Developer of ExamKade</p>
              </div>
              <a
                href="mailto:eduhub532@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-indigo-600 px-4 py-2 font-semibold transition-transform hover:scale-105"
              >
                <Mail className="size-4" />
                Contact via Email
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
