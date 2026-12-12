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
            if(char === '{' || char === '(' || char=== "["){
                stack.push(char);
            }else{
                const top = stack.pop();
                if(top !== pairs[char]) return false;
            }
            
        }
        return stack.length === 0;

        // each opening bracket should have its corresponding closing bracket
        // create stack data structure
        // traverse through string s
            // check for open brackets { ( [
                // push open brackets to stack
        // create variable that contains the last item inside stack
               



    }
}
