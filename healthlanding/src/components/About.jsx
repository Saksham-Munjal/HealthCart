import React from "react";
import { Leaf, HeartHandshake, ShieldCheck, Star } from "lucide-react";

const About = ()=>{
return (
    <section className="bg-gray-50 dark:bg-gray-900 py-16">
        <div className="max-w-6xl mx-auto px-6">
            <h1 className="text-4xl font-bold text-center mb-6 text-gray-900 dark:text-white">
                About 
                <span className="text-green-600">
                    HealthCart
                </span>
            </h1>
            <p className="text-lg text-center text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12">
                At HealthCart, we are dedicated to delivering premium health, fitness,
          and wellness products at unmatched quality and value.  
          We believe wellness should be accessible to everyone.
            </p>

            <div className="grid md:grid-cols-2 gap-10 mb-16">
                <div>
                    <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                     🌱 Our Mission
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        Our mission is to empower individuals and businesses to live healthier, 
                        stronger, and more balanced lives through high-quality products designed 
                         for real-world wellness.  
                    </p>
                </div>
                <div className="rounded-xl overflow-hidden shadow-lg">
                    <img src="https://images.unsplash.com/photo-1578730260644-8d1b35ce2c69?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFdlbGxuZXNzcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D" 
                    alt="Wellness Products"
                    className="w-full h-64 object-cover" 
                    />
                </div>
            </div>
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
                Why Choose Us?
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center">
                    <ShieldCheck className="w-12 h-12 text-green-600 mx-auto mb-4" />
                    <h3 className="font-bold text-xl mb-2 text-gray-900 dark:text-white">
                        Trusted Quality
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                        Every product is tested for durability, safety, and performance.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center">
                    <Leaf className="w-12 h-12 text-green-600 mx-auto mb-4" />
                    <h3 className="font-bold text-xl mb-2 text-gray-900 dark:text-white">
                        Eco-Friendly
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                        Sustainable designs and environment-friendly materials.
                    </p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md text-center">
                    <HeartHandshake className="w-12 h-12 text-green-600 mx-auto mb-4" />
                    <h3 className="font-bold text-xl mb-2 text-gray-900 dark:text-white">
                         Customer First
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                         Support and service you can count on, every step of your journey.
                    </p>
                </div>
            </div>

        </div>
    </section>
);
};
export default About;