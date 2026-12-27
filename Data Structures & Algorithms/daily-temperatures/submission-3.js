class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {

        const stack = [];

        const result = Array(temperatures.length).fill(0);

        for(let i = 0; i< temperatures.length; i++){
            while(stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]){
                const index = stack.pop();
                result[index] = i - index;
            }
            stack.push(i);
        }
        return result;

        // use stack
        // create result with zeros
        
        // loop through temperatures 
         // while conditon
                // stack isnt empty and current temp is greater than the temperature at the top of the stack 
            
            // create index variable and pop index from stack
                // access result array with the popped index and equal it to i - index 
            
            // push index to the stack


            // return result


        return result;
    }
}
