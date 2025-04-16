package com.app.ugram.service;

import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.tag.Tag;
import com.app.ugram.domain.tag.TagRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class TagService {
    private final TagRepository tagRepository;

    @Autowired
    public TagService(TagRepository tagRepository) {
        this.tagRepository = tagRepository;
    }

    public List<Tag> getTagsByPopularity(int limit) {
        List<Tag> unfilteredList =  tagRepository.findAllTags();

        Map<String, Long> countByName = unfilteredList.stream()
            .collect(Collectors.groupingBy(Tag::getName, Collectors.counting()));

        Map<String, Tag> tagByName = unfilteredList.stream()
            .collect(Collectors.toMap(
                Tag::getName,
                tag -> tag,
                (existing, replacement) -> existing
            ));

        List<Tag> sortedByFrequency = countByName.entrySet().stream()
            .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
            .limit(limit)
            .map(entry -> tagByName.get(entry.getKey()))
            .toList();

        return sortedByFrequency;
    }

    public List<String> getTagSuggestionByName(String description, int limit) {
        List<Tag> tags = tagRepository.findByname(description,0, limit);
        List<String> suggestions = new ArrayList<>();
        for (Tag tag : tags) {
            String name = tag.getName();
            if (!suggestions.contains("#"+name)) {
                suggestions.add("#"+name);
            }
        }
        return suggestions;
    }
}
