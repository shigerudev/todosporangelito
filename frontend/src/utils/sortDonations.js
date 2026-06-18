export function sortDonationsByAmountThenRecent(donations) {
  return [...donations].sort((a, b) => {
    if (b.amount !== a.amount) return b.amount - a.amount;
    return b.id - a.id;
  });
}
