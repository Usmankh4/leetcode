class Solution {
    /**
     * @param {number[]} people
     * @param {number} limit
     * @return {number}
     */
    numRescueBoats(people, limit) {

        const sortPeople = people.sort((a,b) => a - b);
        let left = 0;
        let right = people.length - 1;
        let boat = 0;

        while(left <= right){
            if(sortPeople[left] + sortPeople[right] <= limit){// can the lightest person in the sorted array join the heaviest person without exceeding the boat's weight limit? 
            // if yes, increment left pointer
                left++;
            }

            right--;
            boat+=1;

        }
        return boat;

    }
}
