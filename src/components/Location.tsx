import Image from 'next/image';

export function Locations() {
  return (
    <div className="w-full border-y-4 border-neutral-600 bg-neutral-800 px-4 py-16 text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-4 md:flex-row">
        <div className="flex w-fit flex-col gap-2 opacity-70 hover:opacity-100">
          <div className="h-20 w-full border-b pb-4 md:h-28">
            <Image
              width={300}
              height={300}
              src="/review/hq-india.svg"
              alt="location-image"
              className="h-full w-full object-contain"
            />
          </div>
          <p className="text-center text-lg font-medium md:text-xl">INDIA</p>
          <p className="text-center text-sm">
            Plot no.245, lane no. 7, Gandhi Path Rd, <br />
            near by Narayan ji gajak wala, <br />
            Guru Jhambeshwar Nagar A, <br />
            Jaipur, Rajasthan 302021 <br />
            +91 9983034111
          </p>
        </div>
        <div className="flex w-fit flex-col gap-2 opacity-70 hover:opacity-100">
          <div className="h-20 w-full border-b pb-4 md:h-28">
            <Image
              width={300}
              height={300}
              src="/review/hq-uk.svg"
              alt="location-image"
              className="h-full w-full object-contain"
            />
          </div>
          <p className="text-center text-lg font-medium md:text-xl">UK</p>
          <p className="text-center text-sm">
            1-3 St Nicholas Street Worcester <br />
            WR1 1UW, United Kingdom <br />
            +44 7470994018
          </p>
        </div>
        <div className="flex w-fit flex-col gap-2 opacity-70 hover:opacity-100">
          <div className="h-20 w-full border-b pb-4 md:h-28">
            <Image
              width={300}
              height={300}
              src="/review/hq-uae.svg"
              alt="location-image"
              className="h-full w-full object-contain"
            />
          </div>
          <p className="text-center text-lg font-medium md:text-xl">USA</p>
          <p className="text-center text-sm">
            15632 Lucy Lane ,<br /> Frisco , TX , 75033 <br />
            303-589-5158
          </p>
        </div>
      </div>
    </div>
  );
}
