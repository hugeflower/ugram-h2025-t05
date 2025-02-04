package com.app.ugram.domain.tag;

import java.util.List;

public interface TagRepository {
    void createMany(List<Tag> tags);
}
