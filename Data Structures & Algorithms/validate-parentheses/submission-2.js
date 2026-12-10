class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {

        const stack = [];

        const pairs = {
            "}": "{", ")": "(", "]": "["
        }
        for(const char of s){
            if(char === "{" || char === "(" || char === "["){
                stack.push(char);
            }
            else{
                const top = stack.pop();
                if(top !== pairs[char]) return false // when its not an open bracket, we know we have come to a closing bracket which is } ) ]. when that is the case, we want to go into stack, pop out the first element in the stack which is basically the top of the stack and compare whether the top is equal to: access pairs at char meaning go into pairs at index char which will be a closing bracket. when we do that it will be char[}] it will give us the corresponding open bracket thus making the if condition true and not false. 
            }
        }
        return stack.length === 0;
    }
}
