import OrderSuccessPageClient from "./OrderSuccessPageClient";

const OrderSuccessPage = async ({ params }) => {
  const { id } = await params;
  const paymentMethod = "Cash on delivery";

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/get-invoice-details/${id}`
  );
  const data = await res.json();

  return (
    <OrderSuccessPageClient id={id} data={data} paymentMethod={paymentMethod} />
  );
};

export default OrderSuccessPage;
