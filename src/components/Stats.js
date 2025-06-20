export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">
        <em>Start adding some items to your packing list! 🏕️</em>
      </p>
    );

  var totalItems = items.length;
  var totalPackedItems = items.filter((item) => item.packed).length;
  var percentage = totalItems
    ? Math.round((totalPackedItems / totalItems) * 100)
    : 0;

  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "You got everything packed! 🎉"
          : `🎒 You have ${totalItems} items on your list, and you already packed ${totalPackedItems} (${percentage}%)`}
      </em>
    </footer>
  );
}
