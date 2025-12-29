import danielLogo from '/images/image-daniel.jpg';
import kiraLogo from '/images/image-kira.jpg';
import JeanetteLogo from '/images/image-jeanette.jpg';
import PatrickLogo from '/images/image-patrick.jpg';

const TestimonialGridSection = () => {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 md:p-8">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-2 gap-6">
       
          <article className="bg-purple-600 text-white p-8 rounded-xl shadow-lg lg:col-span-2 relative overflow-hidden">
          
            <div className="absolute top-0 right-10 md:right-24">
              <svg width="104" height="102" xmlns="http://www.w3.org/2000/svg" className="opacity-50">
                <path d="M104 102V59.727H84.114c0-5.871.689-11.182 2.068-15.933 1.379-4.75 3.42-9.287 6.125-13.61C95.01 25.86 98.909 22.257 104 19.375V0c-9.758 4.27-17.712 9.874-23.864 16.813-6.151 6.939-10.712 14.545-13.681 22.818C63.485 47.904 62 59.941 62 75.74V102h42zm-62 0V59.727H22.114c0-5.871.689-11.182 2.068-15.933 1.379-4.75 3.42-9.287 6.125-13.61C33.01 25.86 36.909 22.257 42 19.375V0c-9.652 4.27-17.58 9.874-23.784 16.813C12.01 23.752 7.424 31.358 4.455 39.631 1.485 47.904 0 59.941 0 75.74V102h42z" fill="#A775F1" fillRule="nonzero"/>
              </svg>
            </div>
            
            <div className="flex items-center mb-4">
              <img 
                src={danielLogo} 
                alt="Daniel Clifford" 
                className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-purple-300"
              />
              <div className="ml-4">
                <h3 className="font-semibold">Daniel Clifford</h3>
                <p className="text-sm opacity-75">Verified Graduate</p>
              </div>
            </div>
            
            <h2 className="text-xl md:text-2xl font-semibold mb-4 relative z-10">
              I received a job offer mid-course, and the subjects I learned were current, if not more so, in the company I joined. I honestly feel I got every penny's worth.
            </h2>
            
            <p className="opacity-70 leading-relaxed">
              "I was an EMT for many years before I joined the bootcamp. I've been looking to make a transition and have heard some people who had an amazing experience here. I signed up for the free intro course and found it incredibly fun! I enrolled shortly thereafter. The next 12 weeks was the best - and most grueling - time of my life. Since completing the course, I've successfully switched careers, working as a Software Engineer at a VR startup."
            </p>
          </article>

       
          <article className="bg-gray-600 text-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center mb-4">
              <img 
                src="https://images.unsplash.com/photo-1682616443697-9c10b848a21f?w=400&auto=format&fit=crop&q=60" 
                alt="Jonathan Walters" 
                className="w-10 h-10 md:w-12 md:h-12 rounded-full"
              />
              <div className="ml-4">
                <h3 className="font-semibold">Jonathan Walters</h3>
                <p className="text-sm opacity-75">Verified Graduate</p>
              </div>
            </div>
            
            <h2 className="text-xl font-semibold mb-4">
              The team was very supportive and kept me motivated
            </h2>
            
            <p className="opacity-70 leading-relaxed">
              "I started as a total newbie with virtually no coding skills. I now work as a mobile engineer for a big company. This was one of the best investments I've made in myself."
            </p>
          </article>

        
          <article className="bg-white text-gray-800 p-8 rounded-xl shadow-lg lg:row-span-2 lg:col-start-4">
            <div className="flex items-center mb-4">
              <img 
                src={kiraLogo} 
                alt="Kira Whittle" 
                className="w-10 h-10 md:w-12 md:h-12 rounded-full"
              />
              <div className="ml-4">
                <h3 className="font-semibold">Kira Whittle</h3>
                <p className="text-sm opacity-75">Verified Graduate</p>
              </div>
            </div>
            
            <h2 className="text-xl font-semibold mb-4">
              Such a life-changing experience. Highly recommended!
            </h2>
            
            <p className="opacity-70 leading-relaxed">
              "Before joining the bootcamp, I've never written a line of code. I needed some structure from professionals who can help me learn programming step by step. I was encouraged to enroll by a former student of theirs who can only say wonderful things about the program. The entire curriculum and staff did not disappoint. They were very hands-on and I never had to wait long for assistance. The agile team project, in particular, was outstanding. It took my learning to the next level in a way that no tutorial could ever have. In fact, I've often referred to it during interviews as an example of my development experience. It certainly helped me land a job as a full-stack developer after receiving multiple offers. 100% recommend!"
            </p>
          </article>

     
          <article className="bg-white text-gray-800 p-8 rounded-xl shadow-lg">
            <div className="flex items-center mb-4">
              <img 
                src={JeanetteLogo} 
                alt="Jeanette Harmon" 
                className="w-10 h-10 md:w-12 md:h-12 rounded-full"
              />
              <div className="ml-4">
                <h3 className="font-semibold">Jeanette Harmon</h3>
                <p className="text-sm opacity-75">Verified Graduate</p>
              </div>
            </div>
            
            <h2 className="text-xl font-semibold mb-4">
              An overall wonderful and rewarding experience
            </h2>
            
            <p className="opacity-70 leading-relaxed">
              "Thank you for the wonderful experience! I now have a job I really enjoy, and make a good living while doing something I love."
            </p>
          </article>

          
          <article className="bg-gray-900 text-white p-8 rounded-xl shadow-lg lg:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src={PatrickLogo} 
                alt="Patrick Abrams" 
                className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-purple-500"
              />
              <div className="ml-4">
                <h3 className="font-semibold">Patrick Abrams</h3>
                <p className="text-sm opacity-75">Verified Graduate</p>
              </div>
            </div>
            
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              Awesome teaching support from TAs who did the bootcamp themselves. Getting guidance from them and learning from their experiences was easy.
            </h2>
            
            <p className="opacity-70 leading-relaxed">
              "The staff seem genuinely concerned about my progress which I find really refreshing. The program gave me the confidence necessary to be able to go out in the world and present myself as a capable junior developer. The standard is above the rest. You will get the personal attention you need from an incredible community of smart and amazing people."
            </p>
          </article>
        </div>
        
    
        <div className="mt-8 text-center text-gray-600">
          Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">Frontend Mentor</a>. 
          Coded by <span className="font-semibold">Your Name</span>.
        </div>
      </div>
    </div>
  );
};

export default TestimonialGridSection;