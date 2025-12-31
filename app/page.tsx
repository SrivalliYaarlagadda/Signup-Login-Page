// portfolia animation......
// "use client";
// import { useEffect, useRef, useState } from "react";
// import { gsap } from "gsap";

// export default function FloatingPortfolio() {
//   const imageRefs = useRef<HTMLDivElement[]>([]);
//   const floatTweens = useRef<gsap.core.Tween[]>([]);
//   const baseYs = useRef<number[]>([]);
//   const hoverLocked = useRef<boolean[]>([]);

//   const images = [
//     "/ai1.webp",
//     "/ai2.webp",
//     "/ai3.webp",
//     "/ai4.webp",
//     "/ai5.webp",
//     "/ai6.webp",
//   ];

//   const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

//   useEffect(() => {
//     imageRefs.current.forEach((img, i) => {
//       if (!img) return;
//       baseYs.current[i] = 0;
//       hoverLocked.current[i] = false;
//       startFloating(i);
//     });
//   }, []);

//   const startFloating = (i: number) => {
//     const img = imageRefs.current[i];
//     if (!img) return;
//     floatTweens.current[i]?.kill();

//     floatTweens.current[i] = gsap.to(img, {
//       y: `+=${gsap.utils.random(-10, 10)}`,
//       x: `+=${gsap.utils.random(-5, 5)}`,
//       duration: gsap.utils.random(3, 5),
//       repeat: -1,
//       yoyo: true,
//       ease: "sine.inOut",
//     });
//   };

//   const handlePointerMove = (i: number, e: React.PointerEvent) => {
//     if (hoverLocked.current[i]) return;
//     const img = imageRefs.current[i];
//     if (!img) return;

//     const rect = img.getBoundingClientRect();
//     const relativeY = e.clientY - rect.top;

//     if (relativeY < rect.height * 0.95) {
//       hoverLocked.current[i] = true;
//       handleMouseEnter(i);
//     }
//   };

//   const handleMouseEnter = (i: number) => {
//     setHoveredIndex(i);
//     const img = imageRefs.current[i];
//     if (!img) return;

//     floatTweens.current[i]?.pause();

//     gsap.to(img, {
//       y: -40,
//       scale: 1.05,
//       duration: 0.25,
//       ease: "power2.out",
//     });
//   };

//   const handleMouseLeave = (i: number) => {
//     const img = imageRefs.current[i];
//     if (!img) return;

//     gsap.to(img, {
//       y: baseYs.current[i],
//       scale: 1,
//       duration: 0.25,
//       ease: "power2.inOut",
//       onComplete: () => {
//         floatTweens.current[i]?.resume();
//         hoverLocked.current[i] = false;
//       },
//     });
//   };

//   // === Styles ===
//   const sectionStyle: React.CSSProperties = {
//     width: "100%",
//     height: "100vh",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     justifyContent: "center",
//     background: "#fff",
//     overflow: "hidden",
//     position: "relative",
//   };

//   const rowStyle: React.CSSProperties = {
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "flex-end",
//     gap: "8px",
//     position: "relative",
//     zIndex: 10,
//     isolation: "isolate",
//   };

//   const imageWrapper: React.CSSProperties = {
//     position: "relative",
//     width: "180px",
//     height: "240px",
//     overflow: "visible",
//     transformStyle: "preserve-3d",
//     willChange: "transform",
//   };

//   const imageStyle = (src: string): React.CSSProperties => ({
//     position: "absolute",
//     width: "100%",
//     height: "100%",
//     backgroundImage: `url(${src})`,
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     borderRadius: "12px",
//     boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
//     cursor: "pointer",
//     willChange: "transform",
//     transform: "translateZ(0)",
//   });

//   return (
//     <section style={sectionStyle}>
//       <div style={rowStyle}>
//         {images.map((src, i) => (
//           <div key={i} style={imageWrapper}>
//             <div
//               ref={(el) => (imageRefs.current[i] = el!)}
//               style={imageStyle(src)}
//               onPointerMove={(e) => handlePointerMove(i, e)}
//               onPointerLeave={() => handleMouseLeave(i)}
//             />
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }



//signup animations..........
"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Home() {
  const headsRef = useRef<HTMLDivElement[]>([]);
  const pupilsRef = useRef<HTMLDivElement[]>([]);
  const mouthsRef = useRef<HTMLDivElement[]>([]);
  const legsRef = useRef<HTMLDivElement[][]>([]);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [focusedInput, setFocusedInput] = useState<HTMLInputElement | null>(null);

  // Email typing state
  const [emailLetterIndex, setEmailLetterIndex] = useState(0);
// 🧠 Email eye follow watcher
useEffect(() => {
  if (focusedInput === emailRef.current) {
    eyeFollowInput(emailRef.current);
  }
}, [emailLetterIndex, focusedInput]);

  // 🧠 Eye helpers
  const closeEyes = () => {
    pupilsRef.current.forEach((pupil) => {
      if (!pupil) return;
      gsap.to(pupil, { scaleY: 0.1, duration: 0.2, ease: "power2.inOut" });
    });
  };

  const openEyes = () => {
    pupilsRef.current.forEach((pupil) => {
      if (!pupil) return;
      gsap.to(pupil, { scaleY: 1, duration: 0.2, ease: "power2.inOut" });
    });
  };

  // 🧠 Pupils follow mouse
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (focusedInput) return; // Stop mouse-follow while typing

      headsRef.current.forEach((head, idx) => {
        if (!head) return;
        const rect = head.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const dx = e.clientX - cx;
        const dy = e.clientY - cy;

        const pupilLeft = pupilsRef.current[idx * 2];
        const pupilRight = pupilsRef.current[idx * 2 + 1];
        [pupilLeft, pupilRight].forEach((pupil) => {
          if (!pupil) return;
          const maxMove = 5;
          gsap.to(pupil, {
            x: Math.max(Math.min(dx * 0.15, maxMove), -maxMove),
            y: Math.max(Math.min(dy * 0.15, maxMove), -maxMove),
            duration: 0.15,
          });
        });

        const maxTilt = 8;
        gsap.to(head, {
          rotation: (dx / window.innerWidth) * maxTilt,
          transformOrigin: "bottom center",
          duration: 0.2,
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [focusedInput]);

  // 🧠 Head stretching
  const stretchHead = (forward = true) => {
    headsRef.current.forEach((head) => {
      if (!head) return;
      gsap.to(head, {
        scaleX: forward ? 1.08 : 1,
        scaleY: forward ? 1.22 : 1,
        rotation: forward ? 3 : 0,
        transformOrigin: "bottom center",
        duration: 0.6,
        ease: "elastic.out(1, 0.5)",
      });
      gsap.to(head, { skewX: forward ? -4 : 0, duration: 0.6, ease: "power2.out" });
    });
  };

  // 🧠 Mouth expressions
  const setMouthExpression = (expression: "smile" | "neutral" | "sad") => {
    mouthsRef.current.forEach((mouth) => {
      if (!mouth) return;
      const innerMouth = mouth.querySelector("div");
      switch (expression) {
        case "smile":
          gsap.to(mouth, { rotate: 0, scaleY: 1, duration: 0.3, ease: "power2.out" });
          if (innerMouth) {
            innerMouth.classList.remove("rounded-t-full");
            innerMouth.classList.add("rounded-b-full");
          }
          break;
        case "neutral":
          gsap.to(mouth, { scaleY: 1, duration: 0.3, ease: "power2.out" });
          if (innerMouth) {
            innerMouth.classList.remove("rounded-t-full");
            innerMouth.classList.add("rounded-t-full");
          }
          break;
        case "sad":
          gsap.to(mouth, { scaleY: 0.8, duration: 0.3, ease: "power2.out" });
          if (innerMouth) {
            innerMouth.classList.remove("rounded-b-full");
            innerMouth.classList.add("rounded-t-full");
          }
          break;
      }
    });
  };

  // 🧠 Stretch heads for email typing
  const stretchEmailHeads = (indexes: number[], forward = true) => {
    indexes.forEach((idx) => {
      const head = headsRef.current[idx];
      if (!head) return;
      gsap.to(head, {
        scaleX: forward ? 1.08 : 1,
        scaleY: forward ? 1.22 : 1,
        rotation: forward ? 3 : 0,
        transformOrigin: "bottom center",
        duration: 0.6,
        ease: "elastic.out(1, 0.5)",
      });
      gsap.to(head, { skewX: forward ? (idx % 2 === 0 ? -4 : 4) : 0, duration: 0.6, ease: "power2.out" });
    });
  };

  // 🧠 Eye follow focused input
  const eyeFollowInput = (input: HTMLInputElement | null) => {
    if (!input) return;

    const rect = input.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    headsRef.current.forEach((head, idx) => {
      if (!head) return;

      const headRect = head.getBoundingClientRect();
      const hx = headRect.left + headRect.width / 2;
      const hy = headRect.top + headRect.height / 2;

      const dx = cx - hx;
      const dy = cy - hy;

      const pupilLeft = pupilsRef.current[idx * 2];
      const pupilRight = pupilsRef.current[idx * 2 + 1];
      [pupilLeft, pupilRight].forEach((pupil) => {
        if (!pupil) return;
        const maxMove = 8;
        gsap.to(pupil, {
          x: Math.max(Math.min(dx * 0.05, maxMove), -maxMove),
          y: Math.max(Math.min(dy * 0.05, maxMove), -maxMove),
          duration: 0.2,
          ease: "power2.out",
        });
      });
    });
  };


// 🧠 Email typing
const handleEmailInput = (e: React.ChangeEvent<HTMLInputElement>) => {
  const val = e.target.value;
  const pair = emailLetterIndex % 2 === 0 ? [1, 2] : [0, 3];
  stretchEmailHeads([0, 1, 2, 3].filter((i) => !pair.includes(i)), false);
  stretchEmailHeads(pair, true);
  setEmailLetterIndex((prev) => prev + 1);

  // Make eyes follow email field
  eyeFollowInput(emailRef.current);
};

  // 🧠 Password typing
  const handlePasswordInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const pair = val.length % 2 === 0 ? [1, 2] : [0, 3];
    [0, 1, 2, 3].forEach((i) => {
      if (!pair.includes(i)) {
        gsap.to(headsRef.current[i], { scaleX: 1, scaleY: 1, rotation: 0, skewX: 0, duration: 0.4, ease: "power2.out" });
      }
    });
    pair.forEach((idx) => {
      const head = headsRef.current[idx];
      if (!head) return;
      gsap.to(head, { scaleX: 1.08, scaleY: 1.22, rotation: 3, transformOrigin: "bottom center", duration: 0.6, ease: "elastic.out(1,0.5)" });
      gsap.to(head, { skewX: idx % 2 === 0 ? -4 : 4, duration: 0.6, ease: "power2.out" });
    });

    eyeFollowInput(passwordRef.current);
  };

  // 🧠 Focus / Blur
const handleFocus = (type: string) => {
  if (type === "email") {
    setFocusedInput(emailRef.current); // ← this is needed
    stretchHead(true);
    setMouthExpression("smile");
    eyeFollowInput(emailRef.current); // initial position
  } else if (type === "password") {
    setIsPasswordFocused(true);
    setFocusedInput(passwordRef.current);
    eyeFollowInput(passwordRef.current);
  }
};


  const handleBlur = () => {
    stretchHead(false);
    setMouthExpression("neutral");
    setIsPasswordFocused(false);
    setFocusedInput(null);
  };

  const togglePassword = () => {
    setShowPassword((prev) => {
      const next = !prev;
      pupilsRef.current.forEach((pupil) => {
        if (!pupil) return;
        gsap.to(pupil, { x: next ? 0 : -40, y: 0, duration: 0.3, ease: "power2.out" });
      });
      if (next) {
        openEyes();
        stretchHead(true);
      } else {
        closeEyes();
        //stretchHead(false);
      }
      return next;
    });
  };

  const handleLogin = () => {
    setMouthExpression("sad");
  };

  // 🧠 Animation watcher — fixes eye close issue
  useEffect(() => {
    if (isPasswordFocused && !showPassword) {
      closeEyes();
      stretchHead(false);
      setMouthExpression("neutral");
    } else if (isPasswordFocused && showPassword) {
      openEyes();
      stretchHead(true);
      setMouthExpression("smile");
    } else {
      openEyes();
    }
  }, [isPasswordFocused, showPassword]);

  // 🧠 Character walking in
  useEffect(() => {
    headsRef.current.forEach((char, idx) => {
      if (!char) return;
      const finalLeft = char.offsetLeft;
      const finalBottom = parseFloat(window.getComputedStyle(char).bottom);
      gsap.set(char, { left: -200, bottom: finalBottom });

      const leftLeg = legsRef.current[idx]?.[0];
      const rightLeg = legsRef.current[idx]?.[1];

      let leftTween: gsap.core.Tween | null = null;
      let rightTween: gsap.core.Tween | null = null;

      if (leftLeg && rightLeg) {
        leftTween = gsap.to(leftLeg, { rotation: 30, duration: 0.4, yoyo: true, repeat: -1, ease: "sine.inOut", transformOrigin: "top center" });
        rightTween = gsap.to(rightLeg, { rotation: -30, duration: 0.4, yoyo: true, repeat: -1, ease: "sine.inOut", transformOrigin: "top center" });
      }

      gsap.to(char, {
        left: finalLeft,
        duration: 4,
        ease: "power2.out",
        delay: idx * 0.3,
        onComplete: () => {
          leftTween?.kill();
          rightTween?.kill();
          gsap.to([leftLeg, rightLeg], { rotation: 0, duration: 0.2 });
        },
      });
    });
  }, []);

  // 🧠 Automatic blink
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      if (!focusedInput) {
        closeEyes();
        setTimeout(() => { openEyes(); }, 200);
      }
    }, 4000 + Math.random() * 2000);
    return () => clearInterval(blinkInterval);
  }, [focusedInput]);

  // 🧩 Components
  const Eyes = ({ index }: { index: number }) => (
    <div className="flex gap-[10px] mt-2.5">
      {[0, 1].map((eye) => (
        <div key={eye} className="w-5 h-5 bg-white rounded-full relative flex items-center justify-center overflow-hidden">
          <div
            ref={(el) => { if (el) pupilsRef.current[index * 2 + eye] = el; }}
            className="w-[10px] h-[10px] bg-black rounded-full z-[3]"
          ></div>
        </div>
      ))}
    </div>
  );

  const Mouth = ({ index }: { index: number }) => (
    <div
      ref={(el) => { if (el) mouthsRef.current[index] = el; }}
      className="relative w-[20px] h-[10px] mt-2 overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-full h-full bg-black rounded-b-full"></div>
    </div>
  );

  return (
    <main className="flex justify-center items-center h-screen bg-[#F3F3F3] overflow-hidden">
      <div className="flex items-center gap-1">
        {/* Characters */}
        <div className="relative w-[520px] h-[340px]">
          {[
            { color: "bg-[#7C4DFF]", pos: "left-[120px] bottom-[80px] w-[110px] h-[230px] z-[1]" },
            { color: "bg-[#1A1A1A]", pos: "left-[220px] bottom-0 w-[90px] h-[260px] z-[2]" },
            { color: "bg-[#FF6A00]", pos: "left-[40px] bottom-0 w-[200px] h-[160px] rounded-t-[200px] z-[5]" },
            { color: "bg-[#FFD400]", pos: "left-[300px] bottom-0 w-[100px] h-[190px] rounded-t-[60px] z-[4]" },
          ].map((c, i) => (
            <Character
              key={i}
              index={i}
              color={c.color}
              pos={c.pos}
              Eyes={Eyes}
              Mouth={Mouth}
              headsRef={headsRef}
              showLeg={true}
              legsRef={legsRef}
            />
          ))}
        </div>

        {/* Login Form */}
        <div className="bg-white px-10 py-[30px] rounded-[15px] shadow-[0_6px_20px_rgba(0,0,0,0.1)] w-[280px]">
          <h3 className="mb-5 text-lg font-semibold">Welcome back!</h3>

          <input
            ref={emailRef}
            onFocus={() => handleFocus("email")}
            onBlur={handleBlur}
            onInput={handleEmailInput}
            type="email"
            placeholder="Email"
            className="w-full mb-3 p-[10px] border border-gray-300 rounded-md text-[15px]"
          />

          <div className="relative">
            <input
              ref={passwordRef}
              onFocus={() => handleFocus("password")}
              onBlur={handleBlur}
              onInput={handlePasswordInput}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full mb-3 p-[10px] border border-gray-300 rounded-md text-[15px]"
            />
            <span
              onClick={togglePassword}
              className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 text-xs select-none"
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          <button
            onClick={handleLogin}
            onMouseEnter={handleLogin}
            onMouseLeave={() => setMouthExpression("smile")}
            className="w-full bg-black text-white p-[10px] rounded-md text-[15px] cursor-pointer"
          >
            Log In
          </button>
        </div>
      </div>
    </main>
  );
}

// Character Component
const Character = ({
  index,
  color,
  pos,
  Eyes,
  Mouth,
  headsRef,
  showLeg,
  legsRef,
}: {
  index: number;
  color: string;
  pos: string;
  Eyes: any;
  Mouth: any;
  headsRef: React.MutableRefObject<HTMLDivElement[]>;
  showLeg: boolean;
  legsRef: React.MutableRefObject<HTMLDivElement[][]>;
}) => (
  <div
    ref={(el) => { if (el) headsRef.current[index] = el; }}
    className={`absolute flex flex-col items-center justify-start pt-[10px] ${color} ${pos} origin-bottom-center`}
  >
    <Eyes index={index} />
    <Mouth index={index} />
    {showLeg && (
      <div className="absolute -bottom-8 flex gap-6">
        {[0, 1].map((legIdx) => (
          <div
            key={legIdx}
            ref={(el) => {
              if (!legsRef.current[index]) legsRef.current[index] = [];
              if (el) legsRef.current[index][legIdx] = el;
            }}
            className="flex flex-col items-center origin-top"
          >
            <div className="w-2 h-8 bg-black rounded-sm"></div>
            <div className="w-4 h-2 bg-red-800 rounded-full -mt-2"></div>
          </div>
        ))}
      </div>
    )}
  </div>
);
