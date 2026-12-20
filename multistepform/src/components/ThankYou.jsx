import thankYouIcon from "../assets/images/icon-thank-you.svg";

export default function ThankYou() {
  return (
    <div className="flex flex-col items-center py-10 text-center">
      <img src={thankYouIcon} alt="" className="mb-6 h-14 w-14" />
      <h1 className="heading">Thank you!</h1>
      <p className="heading-p">
        Thanks for confirming your subscription! We hope you have fun using our
        platform. If you ever need support, please feel free to email us at
        support@loremgaming.com.
      </p>
    </div>
  );
}
