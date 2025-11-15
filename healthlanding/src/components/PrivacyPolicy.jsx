import React from "react";

const PrivacyPolicy = ()=>{
    return(
        <section className="bg-gray-50 dark:bg-gray-900 py-16">
            <div className="max-w-4xl mx-auto px-6">
                <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white text-center">
                    Privacy Policy
                </h1>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                     At <strong>HealthCart</strong>, we are committed to protecting your privacy.
          This Privacy Policy outlines how we collect, use, and safeguard your information.
                </p>
                <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-900 dark:text-white">
                Information We Collect
                </h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                    We collect personal data such as your name, email, and contact information
          when you register, place an order, or submit a quote request.
                </p>

                <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-900 dark:text-white">
                    How We Use Your Information
                </h2>
                <ul className="list-disc ml-6 text-gray-700 dark:text-gray-300 mb-4 space-y-2">
                    <li>To process orders and quotes</li>
                    <li>To improve customer service and support</li>
                    <li>To send order updates and relevant notifications</li>
                </ul>

                <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-900 dark:text-white">
                    Data Protection
                </h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                     We implement secure measures to protect your data from unauthorized access.
                </p>

                <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-900 dark:text-white">
                     Third-Party Sharing
                </h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                    Your personal data is never sold.  
          We only share it when required for order processing or legal compliance.
                </p>

                <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-900 dark:text-white">
                     Contact Us
                </h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                    For any questions regarding this Privacy Policy, you can reach us at:  
             <br />
                     <strong>Email:</strong> support@healthcart.com
                </p>
            </div>
        </section>
    );
};
export default PrivacyPolicy;