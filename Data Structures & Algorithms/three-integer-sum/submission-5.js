class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {

        nums = nums.sort((a,b) => a - b);
        const result = [];

        for(let i = 0; i< nums.length; i++){

            if(i > 0 && nums[i] === nums[i - 1]) continue;
            let left = i + 1;
            let right = nums.length - 1;
            while(left < right){
                let sum = nums[left] + nums[right] + nums[i];
                if(sum < 0){
                   left++ 
                }
                else if( sum > 0){
                    right --;
                }
                else{
                    result.push([nums[i], nums[left], nums[right]]);
                    left++;
                    right--;
                    while(left < right && nums[left] === nums[left - 1] && nums[right] === nums[right + 1]){
                        left++;
                        right--;
                    }
                }
            }
        
        }
        return result;
    }
}
