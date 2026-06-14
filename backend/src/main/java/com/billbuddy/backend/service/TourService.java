package com.billbuddy.backend.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

import org.springframework.stereotype.Service;

import com.billbuddy.backend.data.TourData;
import com.billbuddy.backend.model.Place;

@Service
public class TourService {

    public Map<String, Object> planTour(String city, int budget, int members) {

        // 🔥 Budget split
        int restaurantBudget = budget * 40 / 100;
        int cafeBudget = budget * 20 / 100;
        int mallBudget = budget * 10 / 100;
        int touristBudget = budget * 30 / 100;

        // 🔥 Generate places
        List<Place> restaurants = generatePlaces(city, "Restaurant");
        List<Place> cafes = generatePlaces(city, "Cafe");
        List<Place> malls = generatePlaces(city, "Mall");
        List<Place> touristPlaces = generatePlaces(city, "Tourist Place");

        // 🔥 Filter by budget
        restaurants = filterByBudget(restaurants, restaurantBudget);
        cafes = filterByBudget(cafes, cafeBudget);
        malls = filterByBudget(malls, mallBudget);
        touristPlaces = filterByBudget(touristPlaces, touristBudget);

        // 🔥 Sort by rating
        sortByRating(restaurants);
        sortByRating(cafes);
        sortByRating(malls);
        sortByRating(touristPlaces);

        // 🔥 Response
        Map<String, Object> res = new HashMap<>();
        res.put("city", city);
        res.put("totalBudget", budget);
        res.put("restaurants", restaurants);
        res.put("cafes", cafes);
        res.put("malls", malls);
        res.put("touristPlaces", touristPlaces);

        return res;
    }

    // =========================
    // 🔥 GENERATE PLACES
    // =========================
    private List<Place> generatePlaces(String city, String type) {

        List<String> basePlaces = TourData.getPlaces(city, type);

        List<Place> list = new ArrayList<>();
        Random random = new Random();

        for (String name : basePlaces) {

            // 👉 Name is already realistic now
            String finalName = name;

            int minPrice = 100 + random.nextInt(400);
            int maxPrice = minPrice + random.nextInt(800);
            double rating = 3.5 + (5.0 - 3.5) * random.nextDouble();

            list.add(new Place(finalName, minPrice, maxPrice, rating, type));
        }

        return list;
    }

    // =========================
    // 💰 FILTER
    // =========================
    private List<Place> filterByBudget(List<Place> list, int budget) {

        List<Place> res = new ArrayList<>();

        for (Place p : list) {
            if (p.getMinPrice() <= budget) {
                res.add(p);
            }
        }

        return res;
    }

    // =========================
    // ⭐ SORT
    // =========================
    private void sortByRating(List<Place> list) {
        list.sort((a, b) -> Double.compare(b.getRating(), a.getRating()));
    }
}