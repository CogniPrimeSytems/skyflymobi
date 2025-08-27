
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
            Your privacy is important to us. This policy outlines how we handle your data across our services.
          </p>
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-8 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">1. Introduction</h2>
              <p className="text-muted-foreground">
                Skyfly.mobi ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website, mobile applications, and integrated services (collectively, the "Services"). We are compliant with the data protection laws of Eswatini and international best practices.
              </p>
            </div>

             <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">2. Information We Collect</h2>
              <p className="text-muted-foreground">
                We collect information that you provide directly to us, information we collect automatically, and information we collect from other sources.
              </p>
              <h3 className="font-semibold">Information You Provide:</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li><b>Personal and Contact Information:</b> Name, email address, phone number, date of birth, physical address, National ID/Passport number when you register for a membership or an account.</li>
                <li><b>Financial Information:</b> In-app wallet details, transaction history, and payment information for e-ticketing and e-commerce purchases, processed securely through our payment partners.</li>
                <li><b>Demographic Information:</b> Occupation, gender, and region for analytics and personalized services.</li>
              </ul>
               <h3 className="font-semibold mt-4">Information We Collect Automatically:</h3>
               <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li><b>Usage Data:</b> We collect data on your interactions with our Services, such as pages visited, features used, time spent, and links clicked.</li>
                <li><b>Device and Technical Data:</b> IP address, browser type, operating system, device identifiers, and other technical information.</li>
                <li><b>Location Data:</b> We may collect your approximate location based on your IP address or more precise location if you grant us permission.</li>
              </ul>
            </div>

             <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">3. How We Use Your Information</h2>
              <p className="text-muted-foreground">
                We use the information we collect for various purposes, including to:
              </p>
               <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Provide, operate, and maintain our Services, including processing transactions and managing memberships.</li>
                <li>Improve, personalize, and expand our Services by understanding user behavior and preferences.</li>
                <li>Develop new products, services, features, and functionality.</li>
                <li>Communicate with you for customer service, to provide updates, and for marketing and promotional purposes, based on your communication preferences.</li>
                <li>Provide anonymized data and analytics to partners like the EFA and PLE for strategic planning, fan engagement, and sponsorship management.</li>
                <li>Detect and prevent fraud, and ensure the security of our platform.</li>
              </ul>
            </div>
            
             <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">4. Information Sharing and Disclosure</h2>
              <p className="text-muted-foreground">
                We do not sell your personal information. We may share your information in the following situations:
              </p>
               <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li><b>With Service Providers:</b> We share information with third-party vendors and service providers that perform services on our behalf, such as payment processing, data analysis, and hosting.</li>
                <li><b>With Partners (EFA/PLE):</b> Anonymized and aggregated demographic and spending data is shared with our core football partners to help them grow and manage the sport.</li>
                <li><b>For Legal Reasons:</b> We may disclose your information if required to do so by law or in response to valid requests by public authorities.</li>
                <li><b>Business Transfers:</b> In connection with any merger, sale of company assets, or acquisition of all or a portion of our business by another company.</li>
              </ul>
            </div>

             <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">5. Data Security</h2>
              <p className="text-muted-foreground">
                We implement a variety of security measures, including encryption and access controls, to maintain the safety of your personal information. Your data is stored on secure servers with both on-site and cloud-based backups to ensure its integrity and availability.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">6. Your Data Rights</h2>
              <p className="text-muted-foreground">
                You have the right to access, correct, or delete your personal data. You can manage your information through your dashboard or by contacting us directly. You can also opt-out of marketing communications at any time.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">7. Changes to This Privacy Policy</h2>
              <p className="text-muted-foreground">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date. We encourage you to review this policy periodically.
              </p>
            </div>

             <div className="space-y-4">
              <h2 className="text-2xl font-headline font-semibold">8. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have any questions about this Privacy Policy, please contact our Data Protection Officer at <a href="mailto:privacy@skyfly.mobi" className="text-primary hover:underline">privacy@skyfly.mobi</a>.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
