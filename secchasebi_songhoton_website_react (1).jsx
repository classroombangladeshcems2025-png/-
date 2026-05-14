import { useState } from "react";

export default function VolunteerOrganizationWebsite() {
  const [news, setNews] = useState([
    "আজকের রক্তদান কর্মসূচি সফলভাবে সম্পন্ন হয়েছে",
    "নতুন স্বেচ্ছাসেবক নিবন্ধন চলছে",
  ]);

  const [newPost, setNewPost] = useState("");

  const addPost = () => {
    if (newPost.trim()) {
      setNews([newPost, ...news]);
      setNewPost("");
    }
  };

  const activities = [
    {
      icon: "🩸",
      title: "রক্তদান কর্মসূচি",
      desc: "জরুরি মুহূর্তে রক্তদানের মাধ্যমে মানুষের জীবন বাঁচাতে আমরা কাজ করি।",
    },
    {
      icon: "📚",
      title: "শিক্ষা সহায়তা",
      desc: "সুবিধাবঞ্চিত শিশুদের শিক্ষা উপকরণ ও সহায়তা প্রদান করা হয়।",
    },
    {
      icon: "🤝",
      title: "মানবিক সহায়তা",
      desc: "দুর্যোগ ও সংকটের সময় অসহায় মানুষের পাশে দাঁড়ানো আমাদের অঙ্গীকার।",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-700 via-green-600 to-emerald-500 text-white py-24 px-6 text-center relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-lg">
            ছদুরখীল নবীন সংঘ
          </h1>

          <p className="text-lg md:text-2xl leading-relaxed max-w-3xl mx-auto mb-8">
            মানবতার সেবায়, সমাজ উন্নয়নে এবং তরুণদের ঐক্যবদ্ধ করতে আমরা কাজ করে যাচ্ছি।
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-green-700 px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition">
              আমাদের সাথে যুক্ত হোন
            </button>

            <button className="border border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-green-700 transition">
              কার্যক্রম দেখুন
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6 text-green-700">আমাদের সম্পর্কে</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            আমরা একটি স্বেচ্ছাসেবী সংগঠন যারা শিক্ষা, রক্তদান, মানবিক সহায়তা এবং সমাজ উন্নয়নমূলক কাজে সক্রিয়ভাবে কাজ করে থাকি।
            তরুণদের একত্রিত করে সমাজে ইতিবাচক পরিবর্তন আনা আমাদের মূল লক্ষ্য।
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac"
          alt="Volunteer"
          className="rounded-[30px] shadow-2xl w-full h-[400px] object-cover"
        />
      </section>

      {/* Activities */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-14 text-green-700">আমাদের কার্যক্রম</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {activities.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-b from-white to-green-50 p-8 rounded-[30px] shadow-lg hover:-translate-y-2 hover:shadow-2xl transition"
              >
                <div className="text-6xl mb-5">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-green-700">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 px-6 bg-green-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6 text-center">
          {[
            ["৫০০+", "স্বেচ্ছাসেবক"],
            ["১০০+", "রক্তদান"],
            ["৫০+", "ইভেন্ট সম্পন্ন"],
            ["১০,০০০+", "মানুষের সহায়তা"],
          ].map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-4xl font-extrabold text-green-700 mb-2">{item[0]}</h3>
              <p className="text-gray-600 text-lg">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-14 text-green-700">আমাদের টিম</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            ["MD Mizanur Rahman", "সভাপতি"],
            ["নাম এখানে", "সাধারণ সম্পাদক"],
            ["নাম এখানে", "সমন্বয়ক"],
          ].map((member, index) => (
            <div key={index} className="bg-white p-8 rounded-[30px] shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
                alt="Team"
                className="w-28 h-28 rounded-full mx-auto object-cover mb-5"
              />

              <h3 className="text-2xl font-bold">{member[0]}</h3>
              <p className="text-green-700 mt-2 text-lg">{member[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* News */}
      <section className="py-20 px-6 bg-green-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
            নিউজ ও ইভেন্ট
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[30px] shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-green-700">
                সাম্প্রতিক আপডেট
              </h3>

              <div className="space-y-4">
                {news.map((item, index) => (
                  <div key={index} className="bg-green-100 p-4 rounded-2xl text-lg">
                    📢 {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-[30px] shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-green-700">
                Admin পোস্ট যোগ করুন
              </h3>

              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="নতুন পোস্ট লিখুন..."
                className="w-full border border-gray-300 rounded-2xl p-4 h-40 outline-none focus:ring-2 focus:ring-green-500"
              />

              <button
                onClick={addPost}
                className="mt-4 bg-green-700 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-800 transition"
              >
                পোস্ট পাবলিশ করুন
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-green-700 mb-12">আমাদের গ্যালারি</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "https://images.unsplash.com/photo-1469571486292-b53601020f88",
              "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c",
              "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",
            ].map((img, index) => (
              <img
                key={index}
                src={img}
                alt="Gallery"
                className="rounded-[30px] shadow-xl h-[260px] w-full object-cover hover:scale-105 transition"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-green-700 text-white py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">যোগাযোগ করুন</h2>

        <p className="text-lg mb-8">
          আমাদের সাথে যুক্ত হতে বা সাহায্যের জন্য যোগাযোগ করুন।
        </p>

        <div className="space-y-3 text-lg">
          <p>📞 ফোন: 01XXXXXXXXX</p>
          <p>📧 ইমেইল: volunteer@example.com</p>
          <p>📍 ঠিকানা: ঢাকা, বাংলাদেশ</p>
        </div>
      </section>

      {/* Admin Access */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <div className="bg-white border border-green-100 shadow-2xl rounded-[30px] p-10 text-center">
          <h2 className="text-4xl font-bold text-green-700 mb-5">Admin Access</h2>

          <p className="text-gray-600 text-lg mb-8">
            এখান থেকে ভবিষ্যতে ওয়েবসাইটের পোস্ট, ছবি ও তথ্য পরিবর্তন করা যাবে।
          </p>

          <div className="bg-gray-100 rounded-2xl p-6 text-left max-w-md mx-auto">
            <p className="mb-3">
              <span className="font-bold">Admin Email:</span> admin@cns.org
            </p>

            <p>
              <span className="font-bold">Password:</span> 12345678
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-5">
        <p>© 2026 ছদুরখীল নবীন সংঘ | সকল অধিকার সংরক্ষিত</p>
      </footer>
    </div>
  );
}
