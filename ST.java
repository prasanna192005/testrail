public class ST {
    
    public static int discountCal(boolean isMember, int purchase){
        if(isMember && purchase > 5000){
            return 20;
        }
        else if(isMember && purchase <= 5000){
            return 10;
        }
        else if(!isMember && purchase > 5000){
            return 5;
        }

       else return 0;
    }
    
    
    public static void main(String[] args) {
        Object[][] testCases = {
                {"TC1", true, 6000, 20},
                {"TC2", true, 3000, 10},
                {"TC3", false, 7000, 5},
                {"TC4", false, 2000, 0},
                {"TC5", true, 8000, -20},
                {"TC6", false, 9000, 5},
                {"TC7", true, 10000, 20},
                {"TC8", false, 5001, 5},
                {"TC9", true, 0, 0},
                {"TC10", false, 4999, 10}
        };

        System.out.println("");
        for (Object[] testCase : testCases) {
            String testCaseName = (String) testCase[0];
            boolean isMember = (boolean) testCase[1];
            int purchase = (int) testCase[2];
            int expectedDiscount = (int) testCase[3];

            int actualDiscount = discountCal(isMember, purchase);
            if (actualDiscount == expectedDiscount) {
                System.out.println(testCaseName + " passed");
            } else {
                System.out.println(testCaseName + " failed: expected " + expectedDiscount + ", got " + actualDiscount);
            }
        }
    }

   
}
