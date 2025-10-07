import BookCard from '../BookCard';

export default function BookCardExample() {
  return (
    <div className="max-w-sm">
      <BookCard
        id={1}
        title="미적분학 - 제8판"
        price={25000}
        department="수학과"
        sellerName="김철수"
        condition="양호"
        onBuyClick={() => console.log('구매하기 clicked')}
      />
    </div>
  );
}
