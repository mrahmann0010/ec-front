import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';

export default function Policies() {
  const { type } = useParams();

  const policies: Record<string, any> = {
    privacy: {
      title: 'Privacy Policy',
      content: [
        'We respect your privacy and are committed to protecting your personal data.',
        'We collect information you provide directly and information about your usage.',
        'Your data is used to process orders, improve services, and send updates.',
        'We do not share your information with third parties without consent.',
        'We use industry-standard encryption to protect your data.',
      ],
    },
    shipping: {
      title: 'Shipping Policy',
      content: [
        'We offer free shipping on orders above ₹500.',
        'Standard delivery takes 3-5 business days.',
        'Express delivery (1-2 days) is available for ₹199.',
        'Orders are processed on business days only.',
        'You will receive a tracking number via email.',
      ],
    },
    refund: {
      title: 'Refund Policy',
      content: [
        'We offer a 30-day money-back guarantee.',
        'Products must be in original condition.',
        'Return shipping is free for defective items.',
        'Refunds are processed within 5-7 business days.',
        'Contact our support team to initiate a return.',
      ],
    },
    terms: {
      title: 'Terms of Service',
      content: [
        'By using our website, you agree to these terms.',
        'You must be at least 18 years old to make purchases.',
        'You are responsible for maintaining account security.',
        'We reserve the right to modify products and pricing.',
        'Unauthorized use of our website is prohibited.',
      ],
    },
  };

  const policy = policies[type as keyof typeof policies] || policies.privacy;

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-light text-gray-900 mb-12">{policy.title}</h1>

          <div className="space-y-6">
            {policy.content.map((paragraph: string, idx: number) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="text-gray-600 leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <div className="mt-12 p-6 bg-stone-50/60 rounded-xl border border-gray-200/50">
            <h3 className="font-medium text-gray-900 mb-2">Questions?</h3>
            <p className="text-gray-600 text-sm">
              Contact us at support@harvest.com or call +91 98765 43210
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
