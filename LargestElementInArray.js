 let x=[1,9,6,3,2];
            let max=x[0];
            for(let i=0;i<x.length;i++)
        {
            if(x[i]>max)
            max=x[i];
        }
document.getElementById("demo").innerHTML="The largest element in the array is "+max;
        console.log(max)
