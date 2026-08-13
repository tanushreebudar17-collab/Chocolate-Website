import { Link } from "react-router-dom";
import { ArrowUpRight, Play, Star } from "lucide-react";

function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-[#F7F3EB] text-[#241C18]"
      id="home"
    >
      {/* =====================================================
          DECORATIVE BACKGROUND
      ===================================================== */}

      <div className="absolute -left-32 top-40 h-72 w-72 rounded-full bg-[#E9DFD0] opacity-60 blur-[2px]" />

      <div className="absolute -right-32 bottom-[-80px] h-80 w-80 rounded-full bg-[#E8DED0] opacity-50" />

      <div className="absolute right-[15%] top-[18%] h-2 w-2 rounded-full bg-[#B96C4F]" />

      <div className="absolute left-[42%] top-[24%] h-1.5 w-1.5 rounded-full bg-[#B96C4F]" />

      {/* =====================================================
          MAIN HERO
      ===================================================== */}

      <div
        className="
          relative mx-auto
          flex w-full max-w-[1500px]
          items-start
          px-6
          pt-[100px]
          pb-14
          sm:px-8
          lg:px-16
          lg:pt-[108px]
          lg:pb-16
        "
      >
        <div
          className="
            grid w-full
            items-start
            gap-12
            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-16
          "
        >

          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <div className="relative z-10 max-w-[600px]">

            {/* Eyebrow */}

            <div className="mb-6 flex items-center gap-3 lg:mb-7">
              <span className="h-px w-10 bg-[#B96C4F]" />

              <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#A65F45] sm:text-[10px] sm:tracking-[0.35em]">
                Luxury Homemade Chocolate
              </p>
            </div>


            {/* Heading */}

            <h1
              className="
                font-serif
                text-[clamp(3.3rem,6vw,6.8rem)]
                font-normal
                leading-[0.9]
                tracking-[-0.055em]
                text-[#241C18]
              "
            >
              Chocolate

              <br />

              <span className="italic text-[#B96C4F]">
                crafted
              </span>

              <br />

              with intention.
            </h1>


            {/* Description */}

            <p
              className="
                mt-7
                max-w-[470px]
                text-[14px]
                font-light
                leading-7
                text-[#766B62]
                sm:mt-8
                sm:text-[15px]
              "
            >
              Discover exquisite handmade chocolates created with carefully
              selected cocoa, thoughtful craftsmanship, and a passion for
              unforgettable moments.
            </p>


            {/* Buttons */}

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:mt-9">

              <Link
                to="/shop"
                className="
                  group
                  inline-flex
                  items-center
                  gap-4
                  rounded-full
                  bg-[#241C18]
                  px-6
                  py-3.5
                  text-[10px]
                  font-medium
                  uppercase
                  tracking-[0.12em]
                  text-white
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-[#B96C4F]
                  sm:px-7
                  sm:py-4
                  sm:text-[11px]
                "
              >
                Explore Collection

                <span
                  className="
                    flex h-7 w-7
                    items-center
                    justify-center
                    rounded-full
                    bg-white/10
                    transition-transform
                    duration-300
                    group-hover:rotate-45
                  "
                >
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.5}
                  />
                </span>
              </Link>


              <button
                className="
                  group
                  flex
                  items-center
                  gap-3
                  px-3
                  py-3
                  text-[10px]
                  uppercase
                  tracking-[0.12em]
                  text-[#514740]
                  sm:px-4
                  sm:text-[11px]
                "
              >
                <span
                  className="
                    flex h-9 w-9
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#B8AEA4]
                    transition-all
                    duration-300
                    group-hover:border-[#241C18]
                    group-hover:bg-[#241C18]
                    group-hover:text-white
                    sm:h-10
                    sm:w-10
                  "
                >
                  <Play
                    size={13}
                    fill="currentColor"
                    strokeWidth={1.2}
                  />
                </span>

                Our Story
              </button>

            </div>


            {/* =================================================
                STATS
            ================================================= */}

            <div
              className="
                mt-10
                flex
                items-center
                gap-5
                border-t
                border-[#D8D0C6]
                pt-6
                sm:mt-12
                sm:gap-8
                sm:pt-7
              "
            >

              {/* Customers */}

              <div>
                <p className="font-serif text-xl text-[#241C18] sm:text-2xl">
                  2.4k+
                </p>

                <p className="mt-1 text-[7px] uppercase tracking-[0.15em] text-[#8C8177] sm:text-[8px] sm:tracking-[0.18em]">
                  Happy Customers
                </p>
              </div>


              <div className="h-9 w-px bg-[#D8D0C6] sm:h-10" />


              {/* Creations */}

              <div>
                <p className="font-serif text-xl text-[#241C18] sm:text-2xl">
                  18+
                </p>

                <p className="mt-1 text-[7px] uppercase tracking-[0.15em] text-[#8C8177] sm:text-[8px] sm:tracking-[0.18em]">
                  Signature Creations
                </p>
              </div>


              <div className="h-9 w-px bg-[#D8D0C6] sm:h-10" />


              {/* Rating */}

              <div>

                <div className="flex items-center gap-1">

                  <Star
                    size={12}
                    fill="#B96C4F"
                    color="#B96C4F"
                  />

                  <p className="font-serif text-xl text-[#241C18] sm:text-2xl">
                    4.9
                  </p>

                </div>

                <p className="mt-1 text-[7px] uppercase tracking-[0.15em] text-[#8C8177] sm:text-[8px] sm:tracking-[0.18em]">
                  Customer Rating
                </p>

              </div>

            </div>

          </div>


          {/* =================================================
              RIGHT IMAGE
          ================================================= */}

          <div
            className="
              relative
              flex
              min-h-[500px]
              items-center
              justify-center
              lg:min-h-[620px]
            "
          >

            {/* Large soft glow */}

            <div
              className="
                absolute
                right-[5%]
                top-[8%]
                h-[420px]
                w-[420px]
                rounded-full
                bg-[#E9DED0]
                opacity-60
                blur-3xl
                sm:h-[500px]
                sm:w-[500px]
              "
            />


            {/* Decorative circles */}

            <div
              className="
                absolute
                right-[12%]
                top-[8%]
                h-[420px]
                w-[420px]
                rounded-full
                border
                border-[#D5C9BB]
                sm:h-[500px]
                sm:w-[500px]
              "
            />

            <div
              className="
                absolute
                right-[16%]
                top-[12%]
                h-[350px]
                w-[350px]
                rounded-full
                border
                border-[#DED5CB]
                sm:h-[420px]
                sm:w-[420px]
              "
            />


            {/* =================================================
                MAIN IMAGE
            ================================================= */}

            <div className="group relative z-10">

              <div
                className="
                  relative
                  h-[500px]
                  w-[350px]
                  overflow-hidden
                  rounded-[10rem_10rem_2rem_2rem]
                  bg-[#DDD0C1]
                  shadow-[0_35px_80px_rgba(55,40,30,0.18)]
                  transition-transform
                  duration-700
                  group-hover:-translate-y-3
                  sm:h-[560px]
                  sm:w-[410px]
                  sm:rounded-[12rem_12rem_2rem_2rem]
                "
              >

                <img
                  src="https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=1000&q=85"
                  alt="Luxury handmade chocolate"
                  className="
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-1000
                    group-hover:scale-105
                  "
                />


                {/* Image overlay */}

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-[#241C18]/30
                    via-transparent
                    to-transparent
                  "
                />


                {/* Image label */}

                <div
                  className="
                    absolute
                    bottom-5
                    left-5
                    right-5
                    flex
                    items-end
                    justify-between
                    sm:bottom-6
                    sm:left-6
                    sm:right-6
                  "
                >

                  <div>

                    <p className="text-[7px] uppercase tracking-[0.2em] text-white/70 sm:text-[8px] sm:tracking-[0.25em]">
                      Signature Collection
                    </p>

                    <p className="mt-1 font-serif text-lg text-white sm:text-xl">
                      Made by hand
                    </p>

                  </div>


                  <div
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-full
                      bg-white/90
                      text-[#241C18]
                      sm:h-10
                      sm:w-10
                    "
                  >
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.4}
                    />
                  </div>

                </div>

              </div>


              {/* =================================================
                  RATING CARD
              ================================================= */}

              <div
                className="
                  absolute
                  -right-7
                  top-16
                  z-20
                  rounded-2xl
                  bg-[#241C18]
                  px-4
                  py-3
                  shadow-xl
                  sm:-right-12
                  sm:top-20
                  sm:px-5
                  sm:py-4
                "
              >

                <div className="flex items-center gap-1">

                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={10}
                      fill="#D79B62"
                      color="#D79B62"
                    />
                  ))}

                </div>

                <p className="mt-2 font-serif text-xl text-white sm:text-2xl">
                  4.9
                </p>

                <p className="mt-0.5 text-[6px] uppercase tracking-[0.13em] text-white/50 sm:text-[7px] sm:tracking-[0.15em]">
                  Loved by customers
                </p>

              </div>


              {/* =================================================
                  HANDMADE CARD
              ================================================= */}

              <div
                className="
                  absolute
                  -left-7
                  bottom-12
                  z-20
                  flex
                  items-center
                  gap-3
                  rounded-full
                  bg-[#F8F3EA]
                  px-3
                  py-2.5
                  shadow-[0_15px_35px_rgba(40,30,20,0.14)]
                  sm:-left-14
                  sm:bottom-16
                  sm:px-4
                  sm:py-3
                "
              >

                <div
                  className="
                    flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    rounded-full
                    bg-[#D9C3A8]
                    font-serif
                    text-sm
                    sm:h-9
                    sm:w-9
                  "
                >
                  V
                </div>

                <div>

                  <p className="text-[6px] uppercase tracking-[0.13em] text-[#95887D] sm:text-[7px] sm:tracking-[0.15em]">
                    Crafted with love
                  </p>

                  <p className="mt-0.5 font-serif text-xs text-[#241C18] sm:text-sm">
                    Veloura Chocolates
                  </p>

                </div>

              </div>

            </div>


            {/* =================================================
                YEAR
            ================================================= */}

            <div className="absolute bottom-2 right-2 hidden text-center lg:block">

              <p className="font-serif text-3xl text-[#B96C4F]">
                2026
              </p>

              <p className="mt-1 text-[7px] uppercase tracking-[0.3em] text-[#95887D]">
                Since day one
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;