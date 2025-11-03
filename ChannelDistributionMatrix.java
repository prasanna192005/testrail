import java.util.*;

public class ChannelDistributionMatrix {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        
        System.out.print("Enter total number of channels (50-100): ");
        int totalChannels = sc.nextInt();

        if (totalChannels < 50 || totalChannels > 100) {
            System.out.println("Total channels must be between 50 and 100!");
            return;
        }

       
        int controlChannels = (int) Math.ceil(totalChannels * 0.10);
        int voiceChannels = totalChannels - controlChannels;

        
        System.out.print("Enter cluster size: ");
        int clusterSize = sc.nextInt();

        if(checkValidCluster(clusterSize)){
            System.out.println("Valid cluster size.");
        } else {
            System.out.println("Invalid cluster size.");
            return ;
        }
        int[] demand = new int[clusterSize];
        int totalDemand = 0;
        for (int i = 0; i < clusterSize; i++) {
            System.out.print("Enter traffic channel demand for Cell " + (i + 1) + ": ");
            demand[i] = sc.nextInt();
            totalDemand += demand[i];
        }

        int[] control = new int[clusterSize];
        int controlIndex = 0;
        for (int i = 0; i < controlChannels; i++) {
            control[controlIndex] = 1; 
            controlIndex = (controlIndex + 2) % clusterSize; 
        }

        
        int[] voice = new int[clusterSize];
        if (totalDemand <= voiceChannels) {
            // Assign exactly as per demand
            for (int i = 0; i < clusterSize; i++) {
                voice[i] = demand[i];
            }
        } else {
            
            for (int i = 0; i < clusterSize; i++) {
                voice[i] = (demand[i] * voiceChannels) / totalDemand;
            }
        }

     
        System.out.println("\n--- Control Channel Matrix ---");
        printClusterMatrix(control, clusterSize);

        System.out.println("\n--- Voice/Data Channel Matrix ---");
        printClusterMatrix(voice, clusterSize);

        sc.close();
    }

    public static boolean checkValidCluster(int n) {
        for (int i = 0; i < 10; i++) {
            for(int j=0;j<10;j++){
                if(i==0 && j==0) continue;
                if(n==(i*i+j*j+i*j)){
                    return true;
                }
            }
        }
        return false;
    }

    public static void printClusterMatrix(int[] arr, int clusterSize) {
        int cols = (int) Math.ceil(Math.sqrt(clusterSize)); // approximate square layout
        int rows = (int) Math.ceil((double) clusterSize / cols);

        int index = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (index < clusterSize) {
                    System.out.print(arr[index] + "\t");
                    index++;
                } else {
                    System.out.print("-\t"); 
                }
            }
            System.out.println();
        }
    }
}
