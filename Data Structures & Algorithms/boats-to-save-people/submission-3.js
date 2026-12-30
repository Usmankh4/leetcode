class Solution {
    /**
     * @param {number[]} people
     * @param {number} limit
     * @return {number}
     */
    numRescueBoats(people, limit) {

        const sortPeople = people.sort(  (a,b) => a - b);
        [1,2,4,5]
       //L       R


        let left = 0;
        let right = people.length - 1;
        let boat = 0;

        while(left <= right){
            // Can lightest person join?
            if(sortPeople[left] + sortPeople[right] <= limit){
                left++;
            }
            // The heaviest person leaves regardless
            right--;
            // increment boat 
            boat++;
        }
        return boat;
    }
}
