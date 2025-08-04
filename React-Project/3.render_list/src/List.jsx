const List =()=>{
    const fruits = [{id: 1,name: "orange",calories: 37},
                    {id: 2,name: "apple",calories: 45},
                    {id: 3,name: "banana",calories: 102},
                    {id: 4,name: "pineapple",calories: 120}];
    // fruits.sort((a,b)=>a.name.localeCompare(bname));
    const lowCalFruit = fruits.filter(fruit =>fruit.calories <100)

    const fruit = lowCalFruit.map(lowcalfruits => <li key={lowcalfruits.id}>
                                        {lowcalfruits.name}:{lowcalfruits.calories}
                                        </li>);
    return(
        <ol>{fruit}</ol>
    );
}
export default List;