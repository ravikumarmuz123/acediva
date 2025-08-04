<?php

namespace Drupal\shared_content\Controller;

use Drupal\Core\Controller\ControllerBase;
use Symfony\Component\HttpFoundation\JsonResponse;
use Drupal\node\Entity\Node;

class SharedContentController extends ControllerBase{
    public function getContent($content_id){
        $node = Node::load($content_id);
        return[
            '#markup' => 'Content not found',
        ];

        // if (!$node) {
        //     // return new JsonResponse(['error' => 'Content not found'], 404);
        //     return[
        //         '#markup' => 'Content not found',
        //     ];
        // }

        // return new JsonResponse([
        //     'html_content' => $node->get('field_html_content')->value,
        //     'last_updated' => $node->getChangedTime(),
        //     'title' => $node->getTitle(),
        // ]);
    }
}
