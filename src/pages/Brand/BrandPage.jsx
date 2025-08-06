const items = [
  {
    id: "1",
    name: "Laptop Pro",
    category: "Electronics",
    price: "$1200.00",
    brand: "Apple",
    model: "MacBook Pro",
    color: "Silver",
  },
  {
    id: "2",
    name: "Mechanical Keyboard",
    category: "Peripherals",
    price: "$150.00",
    brand: "Logitech",
    model: "G29",
    color: "Black",
  },
  {
    id: "3",
    name: "Wireless Mouse",
    category: "Peripherals",
    price: "$75.00",
    brand: "Logitech",
    model: "M185",
    color: "White",
  },
  {
    id: "4",
    name: "Monitor UltraWide",
    category: "Electronics",
    price: "$600.00",
    brand: "Dell",
    model: "UltraWide",
    color: "Black",
  },
  {
    id: "5",
    name: "USB-C Hub",
    category: "Accessories",
    price: "$40.00",
    brand: "Apple",
    model: "USB-C Hub",
    color: "White",
  },
]

function BrandPage() {
  return (
    <div className="container-fluid mx-auto">
      <div className="w-full max-w-2xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Brand Page</h1>
        <div className="border rounded-lg overflow-hidden ">
          <div className="grid grid-cols-7 bg-gray-100 p-3 font-medium">
            <div>ID</div>
            <div>Name</div>
            <div>Brand</div>
            <div>Category</div>
            <div>Model</div>
            <div>Color</div>
            <div className="text-right">Price</div>
          </div>
          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-7 p-3 border-t">
              <div className="font-medium">{item.id}</div>
              <div>{item.name}</div>
              <div>{item.brand}</div>
              <div>{item.category}</div>
              <div>{item.model}</div>
              <div>{item.color}</div>
              <div className="text-right">{item.price}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BrandPage;
