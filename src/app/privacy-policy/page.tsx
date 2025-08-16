
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold flex items-center justify-center gap-3">
            <Shield className="h-10 w-10 text-primary" />
            Privacy Policy
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Your privacy is important to us.
          </p>
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-8 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">Introduction</h2>
              <p className="text-muted-foreground">
                Mbabane Highlanders AM FC ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our mobile application, or engage with our services.
              </p>
            </div>

             <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">Information We Collect</h2>
              <p className="text-muted-foreground">
                We may collect personal information from you in a variety of ways, including when you register for an account, purchase tickets or merchandise, subscribe to our newsletter, or participate in fan surveys. The types of personal information we may collect include:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Personal identification information (Name, email address, phone number, etc.)</li>
                <li>Demographic information (age, gender, etc.)</li>
                <li>Transactional information (purchase history, payment details)</li>
                <li>Technical data (IP address, browser type, etc.)</li>
              </ul>
            </div>

             <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">How We Use Your Information</h2>
              <p className="text-muted-foreground">
                We use the information we collect to:
              </p>
               <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Provide, operate, and maintain our website and services.</li>
                <li>Improve, personalize, and expand our services.</li>
                <li>Understand and analyze how you use our services.</li>
                <li>Process your transactions and manage your orders.</li>
                <li>Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes.</li>
                <li>Send you emails and newsletters.</li>
                <li>Find and prevent fraud.</li>
              </ul>
            </div>
            
             <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">Information Sharing</h2>
              <p className="text-muted-foreground">
                We do not sell, trade, or otherwise transfer to outside parties your Personally Identifiable Information unless we provide users with advance notice. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential.
              </p>
            </div>

             <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">Data Security</h2>
              <p className="text-muted-foreground">
                We have implemented a variety of security measures to maintain the safety of your personal information. Your personal information is contained behind secured networks and is only accessible by a limited number of persons who have special access rights to such systems, and are required to keep the information confidential.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">Your Rights</h2>
              <p className="text-muted-foreground">
                You have the right to access, correct, or delete your personal data. You can also object to or restrict the processing of your data. To exercise these rights, please contact us using the contact information below.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.
              </p>
            </div>

             <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">Contact Us</h2>
              <p className="text-muted-foreground">
                If you have any questions about this Privacy Policy, please contact us at <a href="mailto:info@mbabanehighlanders.co.sz" className="text-primary hover:underline">info@mbabanehighlanders.co.sz</a>.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
