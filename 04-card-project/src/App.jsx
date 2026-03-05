
import Card from './components/Card'
import Backerycard from './components/backerycard'



const App = () => {
  // const jobOpenings = [
  //   {
  //     brandlogo: "https://imgs.search.brave.com/QpQQaUkD0bIAekvPR1Y9cIRFHxNbH1rwZlIsi2kz2D4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTUv/MjEwLzg5MC9zbWFs/bC9tZXRhLWxvZ28t/c3F1YXJlLXJvdW5k/ZWQtbWV0YS1sb2dv/LW1ldGEtbG9nby1m/cmVlLWRvd25sb2Fk/LWZyZWUtcG5nLnBu/Zw",
  //     name: "Meta",
  //     datePosted: "5 days ago",
  //     post: "Frontend Engineer",
  //     tag1: "Full Time",
  //     tag2: "Junior Level",
  //     pay: "$32 ",
  //     location: "Mumbai, India"
  //   },
  //   {
  //     brandlogo: "https://imgs.search.brave.com/U5277xNPG9OFzKoo_fq0Uc7ss2_upkjM5EK2D9os9nM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbmRp/ZWdyb3VuZC5uZXQv/d3AtY29udGVudC91/cGxvYWRzLzIwMjQv/MDMvaW5kaWVibG9n/LWFwcGxlLWxvZ28t/NS5qcGc",
  //     name: "Apple",
  //     datePosted: "2 weeks ago",
  //     post: "iOS Developer",
  //     tag1: "Full Time",
  //     tag2: "Senior Level",
  //     pay: "$55 ",
  //     location: "Bangalore, India"
  //   },
  //   {
  //     brandlogo: "https://imgs.search.brave.com/GxVOq9xuqtiB4Tpa8JJxeWKumoDP0A9x9UXm7yU0e4A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdDMu/ZGVwb3NpdHBob3Rv/cy5jb20vMTAwMTg2/MC8xNjM3NS9pLzQ1/MC9kZXBvc2l0cGhv/dG9zXzE2Mzc1NzYz/Mi1zdG9jay1waG90/by1hbWF6b24tbG9n/by1vbi1hLXdoaXRl/LmpwZw",
  //     name: "Amazon",
  //     datePosted: "10 days ago",
  //     post: "Cloud Support Engineer",
  //     tag1: "Full Time",
  //     tag2: "Junior Level",
  //     pay: "$28 ",
  //     location: "Hyderabad, India"
  //   },
  //   {
  //     brandlogo: "https://imgs.search.brave.com/cuSlAR5WJOPiH4XZwL4Q3HzjTJhHXqDj7hHBHdk4TdE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL3RodW1icy82/Mjk3NjQ3YzdlYzc2/YjgyZmIyMWZjZTMu/cG5n",
  //     name: "Netflix",
  //     datePosted: "1 week ago",
  //     post: "Backend Engineer",
  //     tag1: "Full Time",
  //     tag2: "Senior Level",
  //     pay: "$60 ",
  //     location: "Chennai, India"
  //   },
  //   {
  //     brandlogo: "https://imgs.search.brave.com/rB8PLhzk820m1qDT7TVatfuULU7wydZsoSVkAHpY7kc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTcv/MzU1Lzc4NC9zbWFs/bC9nb29nbGUtbG9n/by1vbi10cmFuc3Bh/cmVudC1iYWNrZ3Jv/dW5kLWZyZWUtcG5n/LnBuZw",
  //     name: "Google",
  //     datePosted: "3 days ago",
  //     post: "Software Engineer",
  //     tag1: "Full Time",
  //     tag2: "Junior Level",
  //     pay: "$40 ",
  //     location: "Pune, India"
  //   },
  //   {
  //     brandlogo: "https://imgs.search.brave.com/Vdv9Jgw1M4HmH_toDArbz82J6lMk3rFB12hUhySLvVA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS12ZWN0/b3IvcHJvZmVzc2lv/bmFsLW1pY3Jvc29m/dC1vZmZpY2Utc29m/dHdhcmUtdmVjdG9y/LWljb25fMTMxNjcw/NC00MjEzMi5qcGc_/c2VtdD1haXNfaHli/cmlkJnc9NzQwJnE9/ODA",
  //     name: "Microsoft",
  //     datePosted: "4 weeks ago",
  //     post: "AI Engineer",
  //     tag1: "Full Time",
  //     tag2: "Senior Level",
  //     pay: "$65 ",
  //     location: "Noida, India"
  //   },
  //   {
  //     brandlogo: "https://imgs.search.brave.com/3BEd_6wZOC6JkO6G_xHQCiH3Xrx_V6n_6-2jbmmifxE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzMyLzIvbnZpZGlh/LWxvZ28tcG5nX3Nl/ZWtsb2dvLTMyMDAx/NS5wbmc",
  //     name: "NVIDIA",
  //     datePosted: "6 days ago",
  //     post: "Machine Learning Engineer",
  //     tag1: "Full Time",
  //     tag2: "Senior Level",
  //     pay: "$70 ",
  //     location: "Delhi, India"
  //   },
  //   {
  //     brandlogo: "https://imgs.search.brave.com/17Z08VaemRypEXW6ZoaC2OUFu3e5iT08tP7EURsEw9Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mYWJy/aWticmFuZHMuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy9BZG9i/ZS1Mb2dvLUhpc3Rv/cnktNC0xMjAweDc1/MC5wbmc",
  //     name: "Adobe",
  //     datePosted: "8 days ago",
  //     post: "UI/UX Designer",
  //     tag1: "Part Time",
  //     tag2: "Junior Level",
  //     pay: "$30 ",
  //     location: "Ahmedabad, India"
  //   },
  //   {
  //     brandlogo: "https://imgs.search.brave.com/wPejJSa8qyzkZdn6eYulJvr4MZVIu4XcSM32fZJ7M1I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE3LzA0/L09yYWNsZS1Mb2dv/LTEtNTAweDI4MS5w/bmc",
  //     name: "Oracle",
  //     datePosted: "2 days ago",
  //     post: "Database Engineer",
  //     tag1: "Full Time",
  //     tag2: "Mid Level",
  //     pay: "$45 ",
  //     location: "Kolkata, India"
  //   },
  //   {
  //     brandlogo: "https://imgs.search.brave.com/ishIP3wcqrPzaSwfc-NsgIvXMOZKOjWAG9LvBwhRYFA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzdiLzgw/L2IzLzdiODBiMzI3/Njg2NmYyMjU4YjU3/MGFhNmMwN2U1NGNh/LmpwZw",
  //     name: "Tesla",
  //     datePosted: "10 weeks ago",
  //     post: "Embedded Systems Developer",
  //     tag1: "Full Time",
  //     tag2: "Senior Level",
  //     pay: "$75 ",
  //     location: "Bangalore, India"
  //   }
  // ];
  const bakeryItems = [
    {
      photo: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec",
      name: "Chocolate Cake",
      ingredients: "Flour, Cocoa Powder, Sugar, Eggs, Butter, Baking Powder",
      price: "$15",
      stock: "In Stock: 30",
      deleteButton: "Delete"
    },
    {
      photo: "https://images.unsplash.com/photo-1542826438-2c6f4f2e2f17",
      name: "Croissant",
      ingredients: "Flour, Butter, Yeast, Sugar, Milk, Salt",
      price: "$3",
      stock: "In Stock: 50",
      deleteButton: "Delete"
    },
    {
      photo: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15",
      name: "Blueberry Muffin",
      ingredients: "Flour, Blueberries, Sugar, Eggs, Butter, Baking Soda",
      price: "$4",
      stock: "In Stock: 40",
      deleteButton: "Delete"
    },
    {
      photo: "https://images.unsplash.com/photo-1551024601-bec78aea704b",
      name: "Donut",
      ingredients: "Flour, Sugar, Yeast, Milk, Eggs, Oil",
      price: "$2",
      stock: "In Stock: 60",
      deleteButton: "Delete"
    },
    {
      photo: "https://images.unsplash.com/photo-1603532648955-039310d9ed75",
      name: "Strawberry Pastry",
      ingredients: "Flour, Strawberries, Cream, Sugar, Butter",
      price: "$5",
      stock: "In Stock: 25",
      deleteButton: "Delete"
    },
    {
      photo: "https://images.unsplash.com/photo-1599785209707-28f2b09f5f9d",
      name: "Garlic Bread",
      ingredients: "Flour, Garlic, Butter, Parsley, Yeast, Salt",
      price: "$6",
      stock: "In Stock: 35",
      deleteButton: "Delete"
    },
    {
      photo: "https://images.unsplash.com/photo-1509440159596-0249088772ff",
      name: "Baguette",
      ingredients: "Flour, Yeast, Water, Salt",
      price: "$4",
      stock: "In Stock: 45",
      deleteButton: "Delete"
    },
    {
      photo: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
      name: "Red Velvet Cupcake",
      ingredients: "Flour, Cocoa Powder, Buttermilk, Sugar, Cream Cheese",
      price: "$3",
      stock: "In Stock: 38",
      deleteButton: "Delete"
    },
    {
      photo: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa",
      name: "Cinnamon Roll",
      ingredients: "Flour, Cinnamon, Sugar, Butter, Yeast",
      price: "$4",
      stock: "In Stock: 28",
      deleteButton: "Delete"
    },
    {
      photo: "https://images.unsplash.com/photo-1617196038433-33e1e3c2ac9c",
      name: "Cheesecake",
      ingredients: "Cream Cheese, Sugar, Eggs, Butter, Biscuit Base",
      price: "$18",
      stock: "In Stock: 20",
      deleteButton: "Delete"
    }
  ];
  return (
    // <div className='parent'>
    //   {jobOpenings.map(function (elem, idx) {
    //     return <div key={idx}> <Ca rd company={elem.name}
    //       post={elem.post}
    //       tag1={elem.tag1}
    //       tag2={elem.tag2}
    //       pay={elem.pay}
    //       datePosted={elem.datePosted}
    //       brandlogo={elem.brandlogo}
    //     />
    //     </div>
    //   })}


    < div className="container" >
      {
        bakeryItems.map(function (elem, index) {
          return <div key={index}>
            <Backerycard
              photo={elem.photo}
              name={elem.name}
              ingredients={elem.ingredients}
              price={elem.price}
              stock={elem.stock}
              deleteButton={elem.deleteButton}



            />

          </div>
        })
      }

    </div >

  )
}

export default App
