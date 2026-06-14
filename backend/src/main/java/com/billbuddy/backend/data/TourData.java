package com.billbuddy.backend.data;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class TourData {

    public static final Map<String, Map<String, List<String>>> CITY_DATA = new HashMap<>();

    static {
        Map<String, List<String>> delhi = new HashMap<>();
        delhi.put("Tourist Place", Arrays.asList("India Gate", "Red Fort", "Qutub Minar", "Lotus Temple", "Akshardham", "Jama Masjid", "Humayun Tomb", "Purana Qila"));
        delhi.put("Restaurant", Arrays.asList("Indian Accent", "Bukhara", "Karim's", "Dum Pukht", "Moti Mahal", "Saravana Bhavan", "Rajinder Da Dhaba"));
        delhi.put("Cafe", Arrays.asList("Diggin", "Big Chill Cafe", "Rose Cafe", "United Coffee House", "AMA Cafe", "Blue Tokai"));
        delhi.put("Mall", Arrays.asList("Select CITYWALK", "DLF Promenade", "Pacific Mall", "Vegas Mall", "Ambience Mall Vasant Kunj"));
        CITY_DATA.put("delhi", delhi);

        Map<String, List<String>> mumbai = new HashMap<>();
        mumbai.put("Tourist Place", Arrays.asList("Gateway of India", "Marine Drive", "Juhu Beach", "Haji Ali Dargah", "Elephanta Caves", "Siddhivinayak Temple"));
        mumbai.put("Restaurant", Arrays.asList("Wasabi by Morimoto", "The Bombay Canteen", "Britannia & Co", "Mahesh Lunch Home", "Trishna", "Leopold Cafe"));
        mumbai.put("Cafe", Arrays.asList("Cafe Mondegar", "Kyani & Co", "Prithvi Cafe", "Candies", "Kala Ghoda Cafe"));
        mumbai.put("Mall", Arrays.asList("Phoenix Palladium", "Infiniti Mall", "Oberoi Mall", "Inorbit Mall", "R City Mall"));
        CITY_DATA.put("mumbai", mumbai);

        Map<String, List<String>> bangalore = new HashMap<>();
        bangalore.put("Tourist Place", Arrays.asList("Bangalore Palace", "Lalbagh Botanical Garden", "Cubbon Park", "Nandi Hills", "Bannerghatta Park"));
        bangalore.put("Restaurant", Arrays.asList("Mavalli Tiffin Room (MTR)", "Vidyarthi Bhavan", "Truffles", "Toit Brewpub", "Karavalli", "Meghana Foods"));
        bangalore.put("Cafe", Arrays.asList("Hole in the Wall Cafe", "Third Wave Coffee", "Dyu Art Cafe", "Glen's Bakehouse", "Cafe Noir"));
        bangalore.put("Mall", Arrays.asList("Orion Mall", "Phoenix Marketcity", "UB City", "Mantri Square", "Forum Mall"));
        CITY_DATA.put("bangalore", bangalore);


    }

    // ✅ HELPER
    public static List<String> getPlaces(String city, String type) {
        if (city == null) return new ArrayList<>();
        
        Map<String, List<String>> cityMap = CITY_DATA.get(city.toLowerCase().trim());
        if (cityMap != null && cityMap.containsKey(type)) {
            return cityMap.get(type);
        }
        
        // Fallback realistic names if city not found
        if (type.equalsIgnoreCase("Restaurant")) {
            return Arrays.asList("The Grand Kitchen", "Spice Symphony", "Urban Grill", "The Rustic Spoon", "Ocean View Dining");
        } else if (type.equalsIgnoreCase("Cafe")) {
            return Arrays.asList("Brew & Bake", "The Coffee Bean", "Sunset Cafe", "Mocha Lounge", "Cafe Delight");
        } else if (type.equalsIgnoreCase("Mall")) {
            return Arrays.asList("City Center Mall", "Nexus Mall", "Grand Galleria", "Metropolis Mall");
        } else {
            return Arrays.asList("Central Park", "City Museum", "Historic Fort", "Grand Palace", "Lake View Point");
        }
    }
}